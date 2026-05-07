import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '@/entities/BlogPost';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal } from 'lucide-react';
import BlogCard from '../components/blog/BlogCard';

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  const categories = ["All", "AI in Healthcare", "Patient Stories", "Medical Research", "Pain Management Tips", "Clinic Updates"];

  useEffect(() => {
    // SEO optimization for surgery alternatives
    document.title = "Non-Surgical Pain Relief Blog | Avoid Surgery with AI & Natural Healing";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover proven alternatives to knee surgery, PRP injections, and painkillers. Expert insights on AI-driven pain diagnosis, natural phytotherapy, and 100% non-surgical recovery for arthritis, osteoarthritis, and chronic pain.");
    }
    
    // Add keywords meta for SEO
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.name = 'keywords';
      document.head.appendChild(keywordsMeta);
    }
    keywordsMeta.content = 'avoid knee surgery, non-surgical pain relief, arthritis alternative treatment, AI pain diagnosis, natural knee cartilage repair, OPTM protocol, avoid knee replacement Delhi, avoid surgery Kolkata';
    
    // Add canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.optmhealthcare.com/blog';
    
    // Fetch posts
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const allPosts = await BlogPost.list('-publicationDate');
        setPosts(allPosts);
        setFilteredPosts(allPosts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPosts();
  }, []);

  useEffect(() => {
    let result = posts;
    
    if (searchTerm) {
      result = result.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (categoryFilter !== 'All') {
      result = result.filter(post => post.category === categoryFilter);
    }
    
    setFilteredPosts(result);
  }, [searchTerm, categoryFilter, posts]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <motion.section 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-20 sm:py-24 text-center bg-gradient-to-br from-white to-green-50"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900">
            The OPTM <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">Health Hub</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
            Your source for the latest insights in AI-driven pain management, medical research, and natural healing from our team of experts.
          </p>
        </div>
      </motion.section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12 sticky top-20 z-20">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-4 flex flex-col md:flex-row items-center gap-4 border">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <label htmlFor="blog-search" className="sr-only">Search articles</label>
            <Input
              id="blog-search"
              name="search"
              placeholder="Search articles..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
             <SlidersHorizontal className="w-5 h-5 text-gray-400" />
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      {/* Blog Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading Posts...</p>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            animate="show"
          >
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <BlogCard key={post.id} post={post} />
              ))
            ) : (
              <div className="md:col-span-2 lg:col-span-3 text-center py-20 bg-white rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800">No Posts Found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}
