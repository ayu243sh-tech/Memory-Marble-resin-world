import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { query: userQuery, lat, lng } = req.body || {};
  const searchTarget = userQuery || 'Shahjahanpur, Uttar Pradesh, India';

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not configured');
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Provide detailed geographic and neighborhood information for visiting or courier dispatching to Memory Marble Atelier in Shahjahanpur, Uttar Pradesh, India near "${searchTarget}".
Include notable transit hubs (Shahjahanpur Railway Station, Bareilly Airport, major arterial roads) and nearby courier distribution hubs on Google Maps.`;

    const toolConfig: Record<string, unknown> = {};
    if (lat && lng && !isNaN(Number(lat)) && !isNaN(Number(lng))) {
      toolConfig.retrievalConfig = {
        latLng: {
          latitude: Number(lat),
          longitude: Number(lng),
        },
      };
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
        ...(Object.keys(toolConfig).length > 0 ? { toolConfig } : {}),
      },
    });

    const candidate = response.candidates?.[0];
    const groundingChunks = candidate?.groundingMetadata?.groundingChunks || [];
    const text = response.text || '';

    const places: Array<{ title: string; uri: string }> = [];
    if (Array.isArray(groundingChunks)) {
      for (const chunk of groundingChunks) {
        const mapItem = (chunk as any).maps;
        if (mapItem) {
          places.push({
            title: mapItem.title || 'Location on Google Maps',
            uri: mapItem.uri || '',
          });
        }
      }
    }

    return res.status(200).json({
      success: true,
      text,
      groundingChunks,
      places,
    });
  } catch {
    const fallbackLocations = [
      {
        title: 'Memory Marble Atelier & Preservation Studio',
        uri: 'https://www.google.com/maps/search/?api=1&query=Civil+Lines+Shahjahanpur+Uttar+Pradesh',
        address: 'B-14, Heritage Artisan Lane, Civil Lines, Shahjahanpur, Uttar Pradesh 242001',
      },
      {
        title: 'Shahjahanpur Junction Railway Station (SPN)',
        uri: 'https://www.google.com/maps/search/?api=1&query=Shahjahanpur+Railway+Station',
        address: 'Primary regional express rail connectivity, 10 mins from the studio.',
      },
      {
        title: 'Bareilly Airport (BEK)',
        uri: 'https://www.google.com/maps/search/?api=1&query=Bareilly+Airport',
        address: 'Closest direct commercial flight terminal (approx. 70 km away).',
      },
    ];

    return res.status(200).json({
      success: true,
      text:
        `Memory Marble Atelier Visit & Dispatch Coordinates\n\n` +
        `• Studio Address: B-14, Heritage Artisan Lane, Civil Lines, Shahjahanpur, Uttar Pradesh 242001.\n` +
        `• Transit Access: Located 3.5 km from Shahjahanpur Junction (SPN), directly accessible via Lucknow-Delhi NH 24 corridor.\n` +
        `• Flower Delivery Reception: Open Monday through Saturday, 9:00 AM – 7:30 PM.`,
      groundingChunks: fallbackLocations.map((p) => ({ maps: { title: p.title, uri: p.uri } })),
      places: fallbackLocations,
      isFallback: true,
    });
  }
}
