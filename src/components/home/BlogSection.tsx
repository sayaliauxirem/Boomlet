import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

const POSTS = [
  { title: 'How to Earn ₹20,000/month by Renting Your DSLR Camera', category: 'Owner Tips', readTime: '5 min', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop' },
  { title: 'Top 10 Items You Can Rent Instead of Buy in 2025', category: 'Renter Guide', readTime: '7 min', img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=250&fit=crop' },
  { title: 'BoomLet KYC: Complete Verification in Under 2 Minutes', category: 'Platform', readTime: '3 min', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop' },
];

export default function BlogSection() {
  return (
    <section className="py-16 bg-grey-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">Knowledge Hub</p>
            <h2 className="section-title">Blog & Insights</h2>
          </div>
          <Link to="/" className="hidden sm:flex items-center gap-2 text-sm text-obsidian font-heading font-600 hover:text-yellow-500 transition-colors">
            All Posts <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((p, i) => (
            <article key={i} className="group bg-white shadow-card hover:shadow-float-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
              <div className="overflow-hidden h-44">
                <img src={p.img} alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-heading font-600 text-yellow-500 bg-yellow-500/10 px-2 py-0.5"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
                    {p.category}
                  </span>
                  <span className="text-grey-dark text-xs">{p.readTime} read</span>
                </div>
                <h3 className="font-heading font-700 text-obsidian text-sm leading-snug mb-3 group-hover:text-yellow-500 transition-colors">
                  {p.title}
                </h3>
                <div className="flex items-center gap-1 text-xs text-grey-dark font-heading font-600 group-hover:text-obsidian transition-colors">
                  <BookOpen size={12} /> Read More <ArrowRight size={12} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
