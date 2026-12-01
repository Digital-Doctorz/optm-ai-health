import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Activity } from 'lucide-react';

export default function BlogCard({ post }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  const formattedDate = post.publicationDate ? new Date(post.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Recently Published';
  const authorName = post.authorName || 'Medical Expert';

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Link to={`/blog/${post.slug}`} className="block h-full group">
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-[0_30px_70px_rgba(0,0,0,0.1)] hover:-translate-y-2 border-slate-100 rounded-[32px] bg-white group">
          <CardHeader className="p-0 relative overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden bg-slate-100">
              <img 
                src={post.featuredImage}
                alt={post.title} 
                width="800"
                height="500"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80'; }}
              />
            </div>
            <div className="absolute top-4 left-4">
              <Badge className="bg-white/90 backdrop-blur-md text-[#004D40] border-none font-black text-[10px] uppercase tracking-widest px-3 py-1 shadow-sm">
                {post.category}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-8 flex-grow flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-[#00C853]">
               <Activity className="w-4 h-4" />
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">Clinical Update</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 leading-[1.2] mb-4 group-hover:text-[#00C853] transition-colors duration-300 tracking-tight line-clamp-2">
              {post.title}
            </h3>
            <p className="text-slate-500 text-base leading-relaxed line-clamp-3 font-medium mb-6">
              {post.excerpt}
            </p>
            <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                   <img 
                     src={post.authorImage || `https://i.pravatar.cc/100?u=${authorName}`} 
                     alt={authorName} 
                     width="40"
                     height="40"
                     className="w-full h-full object-cover"
                     loading="lazy"
                     onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=100&q=80'; }}
                   />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 leading-none mb-1">{authorName}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{formattedDate}</p>
                </div>
              </div>
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-[#00C853] group-hover:text-white transition-all duration-300">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}