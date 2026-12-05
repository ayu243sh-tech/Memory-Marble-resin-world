import React, { useState } from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink, Play } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/mockData';
import { InstagramPost } from '../types';

export const InstagramFeed: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#8C5D23] mb-1.5">
              <Instagram size={14} className="text-[#7D323E]" />
              <span>Behind the Scenes</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#221B16] font-normal tracking-tight">
              Follow Our Creative Journey
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-stone-600">
              Live studio demolding videos, customer unboxings, and preservation updates.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-50 border border-[#DACFBF] rounded-lg text-xs font-semibold text-stone-800 shadow-2xs transition-colors self-start sm:self-auto"
          >
            <Instagram size={16} className="text-[#8C5D23]" />
            <span>@MemoryMarble</span>
            <ExternalLink size={12} className="text-stone-400" />
          </a>
        </div>

        {/* 6-Grid Dynamic Display */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-stone-100 border border-[#EAE3DA] cursor-pointer shadow-xs"
            >
              <img
                src={post.imageUrl}
                alt="Instagram post preview"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white p-3 text-center">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="flex items-center gap-1">
                    <Heart size={14} fill="currentColor" />
                    <span>{post.likes}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={14} fill="currentColor" />
                    <span>{post.comments}</span>
                  </span>
                </div>
                <p className="text-[10px] line-clamp-3 text-stone-200 mt-1 font-normal">
                  {post.caption}
                </p>
              </div>

              {/* Subtle top corner icon */}
              <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-xs p-1 rounded-md text-white">
                <Instagram size={12} />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Post Modal */}
        {selectedPost && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
            onClick={() => setSelectedPost(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square bg-stone-100">
                <img
                  src={selectedPost.imageUrl}
                  alt="Post details"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                  <span className="font-semibold text-stone-900">@MemoryMarble</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-mono">
                      <Heart size={14} className="text-[#7D323E]" /> {selectedPost.likes}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <MessageCircle size={14} /> {selectedPost.comments}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {selectedPost.caption}
                </p>
                <div className="mt-4 pt-3 border-t border-stone-100 flex justify-end">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-4 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
