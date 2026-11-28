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
      className="bg-card rounded-xl sm:rounded-[24px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(76,29,149,0.08)] transition-all duration-300 border border-border hover:border-primary/30 flex flex-col p-4 sm:p-8 h-full group"
    >
      <div className="flex-grow">
        <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
          <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] bg-gradient-to-br ${color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-border/80 group-hover:text-primary/20 transition-colors">{number}</div>
          </div>
        </div>
        
        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">{title}</h3>
        <p className="text-xs sm:text-sm font-semibold text-primary mb-3 sm:mb-4 uppercase tracking-wider">{subtitle}</p>

        <h4 className="text-base sm:text-lg lg:text-xl font-bold text-foreground/90 mb-2 sm:mb-3 leading-snug">{headline}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 sm:mb-5">{description}</p>
        
        <ul className="space-y-2 text-sm text-muted-foreground">
          {keyPoints.map((point, i) => (
            <li key={i} className="flex items-start">
              <CheckCircle className="w-4 h-4 text-primary mr-3 mt-0.5 flex-shrink-0" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-border/50 space-y-2">
        {metrics.map((metric, i) => (
          <div key={i} className={`flex items-center text-xs font-medium px-3 py-1.5 rounded-full ${metric.bgColor}`}>
            <metric.icon className={`w-4 h-4 mr-2 ${metric.textColor} flex-shrink-0`} />
            <span className={`${metric.textColor}`}>{metric.label}:</span>
            <span className={`ml-1 font-bold ${metric.textColor} truncate`}>{metric.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default function ProcessSection() {
  const { t: _t } = useLanguage();
  const [isBookingModalOpen, setIsBookingModalOpen] = React.useState(false);

  const steps = [
    {
      number: "01",
      icon: Search,
      color: "from-primary to-indigo-500",
      title: "Assess (AI Diagnosis)",
      subtitle: "Deep Muscle & Joint Analysis",
      headline: "Gain Deep Insights into Your Health",
      description: "Our AI-driven analysis and advanced biomarker testing reveals your muscle age, inflammation levels, and mobility patterns. This comprehensive assessment identifies the root cause your MRI missed.",
      keyPoints: [
        "60+ biomarkers analyzed by AI",
        "Muscle Age determination",
        "Inflammation pattern mapping",
        "Metabolic dysfunction identification"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "45 minutes", bgColor: "bg-muted", textColor: "text-muted-foreground" }
      ]
    },
    {
      number: "02",
      icon: FileText,
      color: "from-secondary to-blue-500",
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
        { icon: Clock, label: "Duration", value: "60 Minutes", bgColor: "bg-muted", textColor: "text-muted-foreground" },
        { icon: Users, label: "Customization", value: "100% Personalized", bgColor: "bg-primary/10", textColor: "text-primary" }
      ]
    },
    {
      number: "03",
      icon: Zap,
      color: "from-purple-600 to-primary-fixed",
      title: "Treat (Phyto Medicine)",
      subtitle: "Targeted Natural Therapy",
      headline: "Topical Treatment for Deep Cellular Repair",
      description: "Targeted Phyto Medicine is applied topically using specialized techniques (manual, wooden roller, pulse-therapy) in specific postural positions to nourish damaged nerves and muscles.",
      keyPoints: [
        "Natural plant-based compounds",
        "Specialized application techniques",
        "Specific postural positioning",
        "Zero side effects - no oral medication"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "45-90 Days", bgColor: "bg-muted", textColor: "text-muted-foreground" },
        { icon: Percent, label: "Efficacy", value: "96% Effective", bgColor: "bg-secondary/10", textColor: "text-secondary" }
      ]
    },
    {
      number: "04",
      icon: Target,
      color: "from-pink-500 to-rose-500",
      title: "Optimize (Movement RX)",
      subtitle: "Long-term Wellness",
      headline: "Personalized Mobility & Strength Solutions",
      description: "Follow personalized mobility and strength solutions to prevent injuries and ensure long-term physical wellness. Regular monitoring ensures sustained pain relief.",
      keyPoints: [
        "Regular progress monitoring",
        "Treatment plan adjustments",
        "Preventive care protocols",
        "Lifestyle optimization guidance"
      ],
      metrics: [
        { icon: Clock, label: "Duration", value: "Ongoing", bgColor: "bg-muted", textColor: "text-muted-foreground" },
        { icon: Award, label: "Result", value: "Long-term Relief", bgColor: "bg-pink-100", textColor: "text-pink-700" }
      ]
    }
  ];

  return (
    <section id="process" className="pt-20 pb-24 bg-background relative overflow-hidden border-t border-border/50">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-6 py-2 bg-primary/10 rounded-full text-primary text-sm font-bold tracking-widest uppercase mb-6 shadow-sm border border-primary/20">
            <Award className="w-4 h-4 mr-2" />
            The OPTM Method
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight px-4">
            How It Works:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Our 4-Step Data-Driven Process
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4">
            Customized to restore movement and vitality, our scientifically-validated protocol addresses the root cause of chronic pain for lasting relief.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <StepCard key={index} step={step} index={index} />
          ))}
        </div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16 px-4"
          >
            <Link
              to={createPageUrl("our-process")}
              className="inline-flex items-center bg-primary text-primary-foreground px-10 py-4 rounded-[16px] font-bold text-lg hover:bg-primary/90 transition-all shadow-[0_10px_30px_rgba(76,29,149,0.2)] transform hover:-translate-y-1 group"
            >
              <span>Learn More About Our Process</span>
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0" />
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