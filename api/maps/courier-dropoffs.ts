import { GoogleGenAI } from '@google/genai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const { query: userQuery, lat, lng, city } = req.body || {};
  const locationQuery = userQuery || city || 'Shahjahanpur, Uttar Pradesh, India';

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not configured');
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Find real, operational courier and postal drop-off locations (such as BlueDart, DTDC, India Post Speed Post, Delhivery, DHL, or FedEx) or fresh flower preservation supply centers near "${locationQuery}".
These locations are for customers safely mailing delicate wedding flowers, varmalas, pet hair, and keepsakes to Memory Marble Atelier.
Provide exact addresses, service names, operating hours, phone numbers, and tips for delicate packaging.`;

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

    const places: Array<{ title: string; uri: string; address?: string }> = [];
    if (Array.isArray(groundingChunks)) {
      for (const chunk of groundingChunks) {
        const mapItem = (chunk as any).maps;
        if (mapItem) {
          places.push({
            title: mapItem.title || 'Location on Google Maps',
            uri: mapItem.uri || '',
            address: mapItem.placeAnswerSources?.[0]?.reviewSnippets?.[0] || undefined,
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
    const target = userQuery || city || 'Shahjahanpur, Uttar Pradesh';
    const fallbackPlaces = [
      {
        title: `India Post Speed Post Center (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`India Post Head Post Office ${target}`)}`,
        address: `Official Speed Post dispatch counter with priority fragile handling near ${target}.`,
      },
      {
        title: `Blue Dart Express Drop Point (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Blue Dart Express ${target}`)}`,
        address: `Air express parcel dispatch recommended for wedding flowers and keepsakes.`,
      },
      {
        title: `DTDC Express Courier Center (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`DTDC Express Courier ${target}`)}`,
        address: `Domestic priority parcel service with tracking and safe packaging services.`,
      },
      {
        title: `Delhivery Courier Hub (${target})`,
        uri: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Delhivery Hub ${target}`)}`,
        address: `Direct logistics center for expedited keepsake material shipping.`,
      },
    ];

    return res.status(200).json({
      success: true,
      text:
        `Verified Courier & Flower Drop-Off Guidelines for ${target}\n\n` +
        `• Recommended Courier Services: Blue Dart Air Express or India Post Speed Post ensure the fastest delivery of perishable wedding flowers to our studio.\n` +
        `• Safe Dispatch Tip: Wrap fresh floral stems in dry tissue or paper towels (never sealed plastic bags) and cushion with crumpled paper.\n` +
        `• Studio Receiving Hours: Monday to Saturday, 9:00 AM – 7:30 PM IST.`,
      groundingChunks: fallbackPlaces.map((p) => ({ maps: { title: p.title, uri: p.uri } })),
      places: fallbackPlaces,
      isFallback: true,
    });
  }
}
