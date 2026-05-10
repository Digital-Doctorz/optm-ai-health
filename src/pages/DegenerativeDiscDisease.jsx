import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Activity, Shield, Users, TrendingUp } from 'lucide-react';
import AppointmentModal from '@/components/AppointmentModal';
import ConditionPageSEOContent from '../components/ConditionPageSEOContent';
import { useLanguage } from '../components/hooks/useLanguage';

export default function DegenerativeDiscDiseasePage() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = `${t('degenerativeDisc.name')} | OPTM Healthcare`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t('degenerativeDisc.metaTitle'));
    }
  }, [language, t]);

  const metricsData = {
    en: [
      { icon: TrendingUp, value: "96%", label: "Success Rate", description: "Avoiding spinal surgery" },
      { icon: Users, value: "12,000+", label: "Patients Treated", description: "For disc disease" },
      { icon: Activity, value: "In 2–3 Weeks", label: "Pain Relief", description: "Initial improvement" },
      { icon: Shield, value: "Zero", label: "Side Effects", description: "100% natural therapy" },
    ],
    hi: [
      { icon: TrendingUp, value: "96%", label: "सफलता दर", description: "स्पाइनल सर्जरी से बचना" },
      { icon: Users, value: "12,000+", label: "रोगियों का इलाज", description: "डिस्क रोग के लिए" },
      { icon: Activity, value: "2–3 सप्ताह में", label: "दर्द से राहत", description: "प्रारंभिक सुधार" },
      { icon: Shield, value: "शून्य", label: "दुष्प्रभाव", description: "100% प्राकृतिक चिकित्सा" },
    ],
    bn: [
      { icon: TrendingUp, value: "৯৬%", label: "সাফল্যের হার", description: "স্পাইনাল সার্জারি এড়ানো" },
      { icon: Users, value: "১২,০০০+", label: "চিকিৎসিত রোগী", description: "ডিস্ক রোগের জন্য" },
      { icon: Activity, value: "২–৩ সপ্তাহে", label: "ব্যথা উপশম", description: "প্রাথমিক উন্নতি" },
      { icon: Shield, value: "শূন্য", label: "পার্শ্বপ্রতিক্রিয়া", description: "১০০% প্রাকৃতিক থেরাপি" },
    ],
    pa: [
      { icon: TrendingUp, value: "96%", label: "ਸਫਲਤਾ ਦਰ", description: "ਸਪਾਈਨਲ ਸਰਜਰੀ ਤੋਂ ਬਚਣਾ" },
      { icon: Users, value: "12,000+", label: "ਮਰੀਜ਼ਾਂ ਦਾ ਇਲਾਜ", description: "ਡਿਸਕ ਰੋਗ ਲਈ" },
      { icon: Activity, value: "2–3 ਹਫ਼ਤਿਆਂ ਵਿੱਚ", label: "ਦਰਦ ਤੋਂ ਰਾਹਤ", description: "ਸ਼ੁਰੂਆਤੀ ਸੁਧਾਰ" },
      { icon: Shield, value: "ਜ਼ੀਰੋ", label: "ਮਾੜੇ ਪ੍ਰਭਾਵ", description: "100% ਕੁਦਰਤੀ ਥੈਰੇਪੀ" },
    ],
  };
  const successMetrics = metricsData[language] || metricsData.en;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <AppointmentModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-blue-100 rounded-full text-blue-800 text-sm font-bold mb-6">
              <Award className="w-5 h-5 mr-2" />
              {t('degenerativeDisc.badge')}
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Your Disc Didn't Just "Slip." Your Spine Lost Its Support System — Here's What That Means for You.
            </h1>
            
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              Degenerative disc disease sounds terrifying. It isn't a disease, and it isn't a life sentence. It's what happens when the muscles holding your spine together weaken silently over years — until one day the disc gives way and takes the blame. Fix the muscles, and the disc heals. Our AI finds exactly which ones are failing. 96% of patients avoid surgery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookingModalOpen(true)}
                className="bg-gradient-to-r from-blue-700 to-purple-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-800 hover:to-purple-800 transition-all duration-300 shadow-xl flex items-center justify-center group"
              >
                {t('common.bookAssessment')}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Success Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {successMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-center mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <metric.icon className="w-6 h-6 text-blue-700" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-700 mb-1">{metric.value}</div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">{metric.label}</div>
                  <div className="text-xs text-gray-600">{metric.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Patient Reality Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                If Your Back Pain Has Been Going On for More Than 3 Months — This Is Exactly Why.
              </h2>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Look, you didn't get degenerative disc disease overnight. It built up quietly — years of weakening spinal muscles, poor posture, metabolic changes your GP never tested for. By the time the pain becomes unbearable, the structural damage is real. But here's what nobody tells you: the structural damage isn't what's causing 80% of your pain. The inflammation and muscle dysfunction around it is. And that, we can reverse.
              </p>

              <div className="space-y-4 mb-8">
                {Array.isArray(t('degenerativeDisc.strugglePoints.items')) && t('degenerativeDisc.strugglePoints.items').map((pain, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-700">{pain}</p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <p className="text-blue-900 font-semibold">
                  {t('degenerativeDisc.strugglePoints.truth')}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80"
                alt="Patient with back pain"
                className="rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEO Content Block */}
      <ConditionPageSEOContent condition="degenerativeDisc" />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-purple-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              You've Tried Everything Else. Try the One Thing That Actually Looks for the Root Cause.
            </h2>
            <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">For ₹990 — a complete AI biomarker assessment, an expert consultation, and a clear, honest treatment plan. No jargon. No pressure. Just answers you've been waiting for.</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-xl inline-flex items-center group"
            >
              {t('common.bookAssessment')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}