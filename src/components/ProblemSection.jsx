import React from "react";
import { motion } from "framer-motion";
import { TrendingDown } from "lucide-react";

export default function ProblemSection() {
  return (
    <section className="pt-20 pb-24 bg-background relative overflow-hidden border-t border-border/50">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-destructive/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Key Insight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[24px] p-8 sm:p-12 text-white text-center shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_46%,rgba(255,255,255,.05)_50%,transparent_54%)] bg-[length:12px_12px] opacity-5 mix-blend-overlay"></div>
          <div className="relative z-10">
            <TrendingDown className="w-16 h-16 mx-auto mb-6 text-primary-fixed" />
            <h3 className="text-3xl md:text-4xl font-extrabold mb-6">
              The Real Villain? It's Not Your Joints.
            </h3>
            <p className="text-lg md:text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              After 35+ years of research and 100,000+ patients, Dr. Apurba Ganguly's team discovered something conventional medicine keeps missing: your joints don't fail on their own. It's the muscles surrounding them that degenerate first - a condition called <strong className="text-white">MD-OADs (Muscular Dystrophy during Osteoarthritic Disorders)</strong>. When the muscles lose strength, they stop protecting your joints. The joint takes on abnormal load. Cartilage breaks down. Pain follows. Fix the muscle - and you fix the joint. It really is that logical.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
