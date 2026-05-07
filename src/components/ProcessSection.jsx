import React from "react";
import { motion } from "framer-motion";
import { Search, FileText, Zap, Target, ArrowRight, Clock, CheckCircle, Award, Users, Percent } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from '@/utils';
import { useLanguage } from '@/components/hooks/useLanguage';
import AppointmentModal from './AppointmentModal';

const StepCard = ({ step, index }) => {
  const { icon: Icon, color, number, title, subtitle, headline, description, keyPoints, metrics } = step;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.3 }}
      className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 flex flex-col p-4 sm:p-6 h-full"
    >
      <div className="flex-grow">
        <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
            <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-300">{number}</div>
          </div>
        </div>
        
        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-xs sm:text-sm font-semibold text-green-600 mb-2 sm:mb-3">{subtitle}</p>

        <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 mb-2 sm:mb-3">{headline}</h4>
        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 sm:mb-4">{description}</p>
        
        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700">
          {keyPoints.map((point, i) => (
            <li key={i} className="flex items-start">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span className="leading-snug">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200/80 space-y-1.5 sm:space-y-2">
        {metrics.map((metric, i) => (
          <div key={i} className={`flex items-center text-xs font-medium px-2 sm:px-3 py-1 sm:py-1.5 rounded-full ${metric.bgColor}`}>
            <metric.icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 ${metric.textColor} flex-shrink-0`} />
            <span className={`${metric.textColor}`}>{metric.label}:</span>
            <span className={`ml-1 font-bold ${metric.textColor} truncate`}>{metric.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default function ProcessSection() {
  const { t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const steps = [
    {
      number: "01",
      icon: Search,
      color: "from-green-500 to-emerald-500",
      title: "Assess (AI Diagnosis)",
      subtitle: "Deep Muscle & Joint Analysis",
      headline: "Gain Deep Insights into Your Health",
      description: "Our AI-driven analysis and advanced biomarker testing reveals your muscle age, inflammation levels, and mobility patterns. This comprehensive assessment identifies the root cause your MRI missed.",
      keyPoints: [
        "40+ biomarkers analyzed by AI",
        "Muscle Age determination",
        "Inflammation pattern mapping",
        "Metabolic dysfunction identification"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "45 minutes", bgColor: "bg-gray-100", textColor: "text-gray-700" }
      ]
    },
    {
      number: "02",
      icon: FileText,
      color: "from-blue-500 to-sky-500",
      title: "Plan (Precision Action)",
      subtitle: "Personalized Treatment Blueprint",
      headline: "Your Dedicated Program Doctor Creates Your Strategy",
      description: "Based on your AI diagnosis, your dedicated Program Doctor generates personalized strategies to enhance muscle strength and joint function with a clear healing timeline.",
      keyPoints: [
        "Detailed result explanation",
        "Personalized protocol design",
        "Clear healing timeline (42-90 days)",
        "Prevention strategies"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "60 Minutes", bgColor: "bg-gray-100", textColor: "text-gray-700" },
        { icon: Users, label: "Customization", value: "100% Personalized", bgColor: "bg-blue-100", textColor: "text-blue-700" }
      ]
    },
    {
      number: "03",
      icon: Zap,
      color: "from-purple-500 to-violet-500",
      title: "Treat (Phyto Medicine Application)",
      subtitle: "Targeted Natural Therapy",
      headline: "Topical Treatment for Deep Cellular Repair",
      description: "Targeted Phyto Medicine is applied topically using specialized techniques (manual, wooden roller, pulse-therapy) in specific postural positions to nourish damaged nerves and muscles in the legs and lumbar regions.",
      keyPoints: [
        "Natural plant-based compounds applied topically",
        "Specialized application techniques",
        "Specific postural positioning (supine, prone, contralateral)",
        "Zero side effects - no oral medication"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "45-90 Days", bgColor: "bg-gray-100", textColor: "text-gray-700" },
        { icon: Percent, label: "Efficacy", value: "96% Effective", bgColor: "bg-purple-100", textColor: "text-purple-700" }
      ]
    },
    {
      number: "04",
      icon: Target,
      color: "from-red-500 to-orange-500",
      title: "Optimize (Movement RX)",
      subtitle: "Long-term Wellness & Prevention",
      headline: "Personalized Mobility & Strength Solutions",
      description: "Follow personalized mobility and strength solutions to prevent injuries and ensure long-term physical wellness. Regular monitoring ensures sustained pain relief.",
      keyPoints: [
        "Regular progress monitoring",
        "Treatment plan adjustments",
        "Preventive care protocols",
        "Lifestyle optimization guidance"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "Ongoing", bgColor: "bg-gray-100", textColor: "text-gray-700" },
        { icon: Award, label: "Result", value: "Long-term Relief", bgColor: "bg-red-100", textColor: "text-red-700" }
      ]
    }
  ];

  return (
    <section id="process" className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-green-50/50 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-green-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-emerald-200/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-green-100 rounded-full text-green-800 text-xs sm:text-sm font-bold mb-3 sm:mb-4 shadow-sm">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            The OPTM Method
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight px-4">
            How It Works:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-emerald-600">
              Our 4-Step Data-Driven Process
            </span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4">
            Customized to restore movement and vitality, our scientifically-validated protocol addresses the root cause of chronic pain for lasting relief.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mt-8 sm:mt-12 px-4"
          >
            <Link
              to={createPageUrl("OurProcess")}
              className="w-full sm:w-auto bg-gradient-to-r from-green-700 to-emerald-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base lg:text-lg hover:from-green-800 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center group"
            >
              <span className="truncate">Learn More About Our Process</span>
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0" />
            </Link>
        </motion.div>

      </div>
      
      <React.Suspense fallback={null}>
        <AppointmentModal 
          isOpen={isBookingModalOpen} 
          onClose={() => setIsBookingModalOpen(false)} 
        />
      </React.Suspense>

      <style>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}