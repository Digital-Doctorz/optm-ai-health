import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BlogPost } from '../entities/BlogPost';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal, Activity, Award, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import BlogCard from '../components/blog/BlogCard';
import PageFAQ from '../components/PageFAQ';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/components/hooks/useLanguage';

export default function BlogPage() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  const categories = ["All", "Clinical Insights", "Treatment Guide", "Patient Stories", "Medical Research", "Wellness", "AI in Healthcare", "Regional Health", "Sports Medicine", "Clinical News", "Occupational Health"];

  useEffect(() => {
    document.title = "Medical Knowledge Hub | AI-Driven Non-Surgical Solutions | OPTM Healthcare";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Medical Knowledge Hub | AI-Driven Non-Surgical Solutions | OPTM Healthcare");
    }
    
    // Fetch posts
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const allPosts = await BlogPost.list('-publicationDate');
        console.log('Blog posts fetched:', allPosts);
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

  const featuredPost = posts[0];

  return (
    <div className="bg-[#F8FAFC] min-h-screen font-sans selection:bg-[#00C853] selection:text-white">
      {/* 1. Ultra-Premium Hero Section */}
      {/* 1. Professional Medical Hero Section */}
      <section className="relative pt-32 pb-40 bg-[#004D40] overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,83,0.1),transparent)]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="bg-[#00C853] text-white border-none mb-8 px-6 py-2 text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_0_30px_rgba(0,200,83,0.2)]">
              Clinical Knowledge Hub
            </Badge>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-tight">
              Clinic notes, papers, and patient stories on non-surgical pain care
            </h1>
            <p className="text-lg md:text-xl text-green-50/70 max-w-2xl mx-auto mb-12 font-medium leading-relaxed italic">
              "35 years of work on joint pain without an operation — biomarker panels, plant compounds, and what actually changed in clinic."
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <Button asChild className="bg-[#00C853] hover:bg-[#00E676] text-[#004D40] font-black px-12 py-8 text-sm rounded-2xl uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95">
                <a href="tel:+919555955595">{t('footer.callToBook')}</a>
              </Button>
              <Button variant="outline" className="bg-white/5 text-white border-white/20 hover:bg-white/10 px-12 py-8 text-sm rounded-2xl uppercase tracking-widest backdrop-blur-md">
                Research Papers
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Trust metrics bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="bg-white/80 backdrop-blur-2xl rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-white/50 p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="flex items-center gap-5 md:gap-8 group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#004D40] rounded-[24px] flex-shrink-0 flex items-center justify-center text-[#00C853] shadow-lg group-hover:scale-110 transition-transform">
              <Activity className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-black text-slate-900 leading-none mb-1">1.2 Lakh+</p>
              <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-400">Patients Treated</p>
            </div>
          </div>
          <div className="flex items-center gap-5 md:gap-8 group border-y md:border-y-0 md:border-x border-slate-100 py-6 md:py-0 md:px-8">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#00C853] rounded-[24px] flex-shrink-0 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <Activity className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-black text-slate-900 leading-none mb-1">92%</p>
              <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-400">Clinical Success Rate</p>
            </div>
          </div>
          <div className="flex items-center gap-5 md:gap-8 group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 rounded-[24px] flex-shrink-0 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <Award className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <div>
              <p className="text-2xl md:text-4xl font-black text-slate-900 leading-none mb-1">120+</p>
              <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-slate-400">Global Research Papers</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. High-Authority Featured Article */}
      {!searchTerm && categoryFilter === 'All' && featuredPost && (
        <section className="py-32 max-w-7xl mx-auto px-4">
          <div className="group relative grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-[56px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-slate-100 hover:shadow-[0_40px_120px_rgba(0,200,83,0.1)] transition-all duration-700">
            <div className="lg:col-span-7 relative overflow-hidden">
              <img 
                src={featuredPost.featuredImage} 
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                width="1200"
                height="675"
                onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
              <div className="absolute top-10 left-10">
                <Badge className="bg-[#00C853] text-white px-6 py-2 text-sm font-black tracking-wider uppercase">LATEST ARTICLE</Badge>
              </div>
            </div>
            <div className="lg:col-span-5 p-12 lg:p-20 flex flex-col justify-center">
              <Badge variant="outline" className="w-fit mb-8 border-[#00C853] text-[#00C853] font-black px-4 py-1 uppercase tracking-widest text-xs">
                {featuredPost.category}
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.1] group-hover:text-[#00C853] transition-colors duration-500">
                <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
              </h2>
              <p className="text-xl text-slate-500 mb-12 leading-relaxed font-medium italic relative pl-8 border-l-2 border-slate-100">
                "{featuredPost.excerpt}"
              </p>
              
              <div className="flex items-center gap-5 mb-12 p-6 bg-slate-50 rounded-3xl w-fit">
                <div className="w-14 h-14 bg-[#004D40] rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                   <img src={featuredPost.authorImage} alt={featuredPost.authorName} width="56" height="56" className="w-full h-full object-cover" loading="lazy" onError={(e) => { const img = /** @type {HTMLImageElement} */ (e.target); img.src = 'https://images.unsplash.com/photo-1559839734-2b71ef159950?auto=format&fit=crop&w=100&q=80'; }} />
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg">{featuredPost.authorName}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00C853]">Senior Clinical Expert</p>
                </div>
              </div>

              <Button asChild className="bg-slate-900 hover:bg-black text-white px-10 py-8 rounded-[20px] font-black uppercase tracking-[0.2em] w-fit shadow-xl hover:-translate-y-1 transition-all">
                <Link to={`/blog/${featuredPost.slug}`} className="flex items-center gap-4">
                  READ THE ARTICLE <ChevronRight className="w-5 h-5 text-[#00C853]" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* 4. Intelligent Search & Navigation */}
      <div className="max-w-7xl mx-auto px-4 mb-24 sticky top-24 z-40">
        <div className="bg-white/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-5 flex flex-col md:flex-row items-center gap-5 border border-white/50">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#00C853]" />
            <Input
              aria-label="Search articles, treatments, or symptoms"
              placeholder="Search articles, treatments, or symptoms..."
              className="pl-16 h-16 text-xl border-none focus:ring-0 bg-slate-100/50 rounded-2xl placeholder:text-slate-400 font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
             <div className="p-4 bg-slate-100 rounded-2xl text-slate-500">
               <SlidersHorizontal className="w-6 h-6" />
             </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger aria-label="Filter articles by category" className="w-full md:w-[280px] h-16 bg-slate-900 text-white border-none rounded-2xl text-lg font-black uppercase tracking-widest px-8 shadow-xl">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-none shadow-2xl">
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat} className="py-4 font-bold text-slate-700 focus:bg-[#00C853] focus:text-white transition-colors cursor-pointer">{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      {/* 5. Medical Knowledge Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-40">
        {loading ? (
          <div className="text-center py-40">
            <div className="w-20 h-20 border-8 border-[#00C853] border-t-transparent rounded-full animate-spin mx-auto shadow-2xl"></div>
            <p className="mt-10 text-slate-400 font-black uppercase tracking-[0.3em] text-sm animate-pulse">Loading articles...</p>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <BlogCard key={post.id} post={post} />
              ))
            ) : (
              <div className="md:col-span-2 lg:col-span-3 text-center py-40 bg-white rounded-[64px] border-4 border-dashed border-slate-100 shadow-inner">
                <div className="text-8xl mb-8 grayscale opacity-30">🧬</div>
                <h3 className="text-3xl font-black text-slate-900 mb-4">No articles match that search</h3>
                <p className="text-slate-400 text-xl font-medium">Try a simpler term, or clear the filters.</p>
                <Button onClick={() => {setSearchTerm(''); setCategoryFilter('All');}} variant="outline" className="mt-12 h-16 px-12 rounded-2xl font-black uppercase tracking-widest border-2 hover:bg-[#00C853] hover:text-white hover:border-[#00C853] transition-all">{t('footer.clearAllFilters')}</Button>
              </div>
            )}
          </motion.div>
        )}
      </main>

      {/* 6. High-Conversion Newsletter Section */}
      <section className="bg-[#004D40] py-32 px-4 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00C853]/10 rounded-full blur-[150px] -mr-96 -mt-96"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00C853]/10 rounded-full blur-[120px] -ml-64 -mb-64"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter">
              Clinic writing on <span className="text-[#00C853]">pain without surgery</span>
            </h2>
            <p className="text-xl md:text-2xl text-green-50/60 mb-16 max-w-3xl mx-auto font-medium leading-relaxed">
              Occasional notes on biomarker work, plant-compound protocols, and recovery without an operation. No weekly hype list.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 max-w-2xl mx-auto bg-white/10 p-4 rounded-[32px] backdrop-blur-xl border border-white/10 shadow-2xl">
              <Input 
                aria-label="Your email address"
                placeholder="Enter your professional email" 
                className="bg-transparent border-none h-16 text-xl rounded-2xl focus:ring-0 placeholder:text-white/40 font-medium px-6" 
              />
              <Button className="bg-[#00C853] hover:bg-[#00E676] text-[#004D40] font-black h-16 px-12 rounded-2xl uppercase tracking-[0.2em] text-sm shadow-xl transition-all hover:scale-105 active:scale-95">
                SUBSCRIBE NOW
              </Button>
            </div>
            <p className="mt-8 text-white/30 text-xs font-black uppercase tracking-[0.3em]">
              Trusted by 50,000+ medical professionals and patients worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      <PageFAQ path="/blog" title="Questions About the OPTM Blog" className="py-16 bg-white" />
    </div>

  );
}

