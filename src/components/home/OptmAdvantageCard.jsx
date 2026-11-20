import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from '@/components/hooks/useLanguage';

const colorVariants = {
  emerald: {
    "--advantage-color": "hsl(158 100% 29%)",
    "--advantage-color-hover": "hsl(158 100% 34%)",
    "--advantage-color-light": "hsl(158 90% 85%)",
    "--advantage-color-dark": "hsl(150 84% 96%)",
    "--advantage-soft": "hsl(158 70% 92%)",
    "--advantage-soft-hover": "hsl(158 78% 88%)",
  },
  teal: {
    "--advantage-color": "hsl(172 80% 32%)",
    "--advantage-color-hover": "hsl(172 84% 37%)",
    "--advantage-color-light": "hsl(172 86% 82%)",
    "--advantage-color-dark": "hsl(170 90% 95%)",
    "--advantage-soft": "hsl(172 70% 92%)",
    "--advantage-soft-hover": "hsl(172 76% 86%)",
  },
  deep: {
    "--advantage-color": "hsl(199 92% 34%)",
    "--advantage-color-hover": "hsl(199 96% 40%)",
    "--advantage-color-light": "hsl(199 90% 82%)",
    "--advantage-color-dark": "hsl(205 92% 95%)",
    "--advantage-soft": "hsl(199 80% 92%)",
    "--advantage-soft-hover": "hsl(199 86% 86%)",
  },
};

const containerVariants = {
  hidden: { opacity: 0, y: 52, scale: 0.96 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
      delay: 0.08 * i,
    },
  }),
};

const cardHoverVariants = {
  initial: { y: 0, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" },
  hover: {
    y: -12,
    boxShadow: "0 28px 50px -16px rgba(16,185,129,0.28)",
    transition: { type: "spring", stiffness: 260, damping: 15, mass: 0.8 },
  },
};

const glowVariants = {
  initial: { opacity: 0.35, scale: 0.9 },
  hover: {
    opacity: 1,
    scale: 1.3,
    transition: { type: "spring", stiffness: 160, damping: 18 },
  },
};

const iconWrapVariants = {
  initial: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.14,
    rotate: -8,
    transition: { type: "spring", stiffness: 260, damping: 12 },
  },
};

const floatVariants = {
  initial: { y: 0 },
  float: {
    y: [0, -6, 0],
    transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 240, damping: 14, delay: 0.3 },
  },
};

const chipVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 16 },
  },
};

function ShineSweep() {
  return (
    <div
      className="absolute inset-y-0 -left-3/4 z-30 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
      aria-hidden="true"
    />
  );
}

export default function OptmAdvantageCard({ index, tag, title, desc, stat, Icon, color, href, className }) {
  const { t } = useLanguage();
  const cardStyle = colorVariants[color];
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 220, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 220, damping: 18 });

  function handleMouseMove(e) {
    if (reduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    if (reduceMotion) return;
    mx.set(0);
    my.set(0);
  }

  const Interactive = href ? Link : "div";
  const linkProps = href ? { to: href } : {};

  return (
    <motion.div
      custom={index}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      style={cardStyle}
      className={className}
    >
      <Interactive
        {...linkProps}
        className={
          href
            ? "block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--advantage-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl"
            : "block h-full"
        }
        aria-label={`${title}: ${desc}`}
      >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={reduceMotion ? undefined : { rotateX: rx, rotateY: ry }}
        variants={cardHoverVariants}
        whileHover="hover"
        initial="initial"
        animate="initial"
        className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-2xl border border-border/60 bg-card p-3 transition-colors duration-500 sm:p-5"
      >
        <div
          className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ background: "linear-gradient(90deg, var(--advantage-color), var(--advantage-color-light))" }}
          aria-hidden="true"
        />

        <motion.div
          variants={glowVariants}
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at 50% 20%, var(--advantage-color-light) 0%, transparent 78%)" }}
          aria-hidden="true"
        />

        <ShineSweep />

        <motion.div
          variants={badgeVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="absolute top-3 right-3 z-20 font-mono text-xs font-bold text-muted-foreground/50 sm:text-sm"
        >
          {String(index).padStart(2, "0")}
        </motion.div>

        <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-colors duration-500 group-hover:border-[var(--advantage-color)]/40" aria-hidden="true" />

        <motion.div
          variants={floatVariants}
          animate={reduceMotion ? undefined : "float"}
          className="relative z-10 mb-2 mt-4 flex justify-center sm:mb-5"
        >
          <motion.div variants={iconWrapVariants} className="relative">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-500 sm:h-20 sm:w-20"
              style={{
                backgroundColor: "var(--advantage-soft)",
                color: "var(--advantage-color)",
                boxShadow: "0 8px 24px -10px var(--advantage-color)",
              }}
            >
              <Icon className="h-7 w-7 sm:h-10 sm:w-10 transition-transform duration-500 group-hover:scale-105" strokeWidth={1.7} />
            </div>
          </motion.div>
        </motion.div>

        <div className="relative z-20 min-h-0">
          <span
            className="mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:mb-2 sm:px-3 sm:py-1 sm:text-xs"
            style={{ backgroundColor: "var(--advantage-color-dark)", color: "var(--advantage-color)" }}
          >
            {tag}
          </span>
          <h4 className="text-sm font-bold leading-snug text-foreground sm:text-base md:text-lg">{title}</h4>
          <div className="mt-1 sm:mt-3">
            <p className="hidden text-xs leading-relaxed text-muted-foreground sm:text-sm md:block">{desc}</p>
            <div className="mt-2 flex items-center gap-2 sm:mt-3">
              {stat && (
                <motion.div
                  variants={chipVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500 sm:px-3 sm:py-1 sm:text-xs"
                  style={{ color: "var(--advantage-color)", backgroundColor: "var(--advantage-soft)" }}
                >
                  {stat}
                </motion.div>
              )}
              <span className="hidden items-center gap-1 text-[11px] font-semibold text-[var(--advantage-color)] opacity-0 transition-all duration-500 group-hover:opacity-100 sm:inline-flex sm:text-xs">
                {t('common.learnMore')}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
      </Interactive>
    </motion.div>
  );
}
