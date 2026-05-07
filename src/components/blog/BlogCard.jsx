import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import { createPageUrl } from '@/utils';

export default function BlogCard({ post }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  // High-quality, curated fallback images for each category
  const fallbackImages = {
    "AI in Healthcare": 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    "Patient Stories": 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    "Medical Research": 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    "Pain Management Tips": 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    "Clinic Updates": 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
  };

  const generalFallback = 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80';

  const handleImageError = (e) => {
    // Prevent infinite loop
    e.target.onerror = null;
    // Use category-specific fallback, or general medical image
    e.target.src = fallbackImages[post.category] || generalFallback;
  };

  // Use featured image if available, otherwise use category fallback immediately
  const imageSrc = post.featuredImage || fallbackImages[post.category] || generalFallback;

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Link to={createPageUrl(`blog-post?slug=${post.slug}`)} className="block h-full group">
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-gray-200/80">
          <CardHeader className="p-0">
            <div className="aspect-video overflow-hidden bg-gray-200">
              <img 
                src={imageSrc}
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                onError={handleImageError}
              />
            </div>
          </CardHeader>
          <CardContent className="p-6 flex-grow">
            <Badge variant="outline" className="mb-3 text-green-700 border-green-200">{post.category}</Badge>
            <h3 className="text-xl font-bold text-gray-900 leading-tight mb-3 group-hover:text-green-700 transition-colors">
              {post.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </CardContent>
          <CardFooter className="p-6 pt-0 flex justify-between items-center text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <div className="flex items-center"><User className="w-3 h-3 mr-1.5" />{post.author}</div>
              <div className="flex items-center"><Calendar className="w-3 h-3 mr-1.5" />{format(new Date(post.publicationDate), 'MMM dd, yyyy')}</div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-transform" />
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}