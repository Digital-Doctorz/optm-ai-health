/**
 * Static Tailwind class bundles for runtime colour selection.
 *
 * Tailwind's JIT only generates classes it can see as literal strings in
 * source files, so `bg-${color}-600` interpolations never make it into the
 * CSS. Any dynamic colour must be looked up from a literal map like this.
 *
 * Usage:
 *   const COLOR = getColorClasses(color);            // blue fallback
 *   <div className={COLOR.solid} />                  // bg-{color}-600
 *   <div className={COLOR.soft} />                   // bg-{color}-50 border-{color}-200
 *   <div className={COLOR.tint} />                   // bg-{color}-100
 *   <div className={`${COLOR.tintText} ...`} />      // text-{color}-700
 *   <div className={COLOR.badge} />                  // bg-{color}-100 text-{color}-700
 *   <div className={COLOR.text} />                   // text-{color}-600
 */

const COLOR_CLASSES = {
  blue:    { solid: 'bg-blue-600',    soft: 'bg-blue-50 border-blue-200',       tint: 'bg-blue-100',    text: 'text-blue-600',    badge: 'bg-blue-100 text-blue-700' },
  green:   { solid: 'bg-green-600',   soft: 'bg-green-50 border-green-200',     tint: 'bg-green-100',   text: 'text-green-600',   badge: 'bg-green-100 text-green-700' },
  purple:  { solid: 'bg-purple-600',  soft: 'bg-purple-50 border-purple-200',   tint: 'bg-purple-100',  text: 'text-purple-600',  badge: 'bg-purple-100 text-purple-700' },
  orange:  { solid: 'bg-orange-600',  soft: 'bg-orange-50 border-orange-200',   tint: 'bg-orange-100',  text: 'text-orange-600',  badge: 'bg-orange-100 text-orange-700' },
  red:     { solid: 'bg-red-600',     soft: 'bg-red-50 border-red-200',         tint: 'bg-red-100',     text: 'text-red-600',     badge: 'bg-red-100 text-red-700' },
  yellow:  { solid: 'bg-yellow-600',  soft: 'bg-yellow-50 border-yellow-200',   tint: 'bg-yellow-100',  text: 'text-yellow-600',  badge: 'bg-yellow-100 text-yellow-700' },
  emerald: { solid: 'bg-emerald-600', soft: 'bg-emerald-50 border-emerald-200', tint: 'bg-emerald-100', text: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' },
  teal:    { solid: 'bg-teal-600',    soft: 'bg-teal-50 border-teal-200',       tint: 'bg-teal-100',    text: 'text-teal-600',    badge: 'bg-teal-100 text-teal-700' },
  amber:   { solid: 'bg-amber-600',   soft: 'bg-amber-50 border-amber-200',     tint: 'bg-amber-100',   text: 'text-amber-600',   badge: 'bg-amber-100 text-amber-700' },
};

export const getColorClasses = (color, fallback = 'blue') =>
  COLOR_CLASSES[color] || COLOR_CLASSES[fallback];

export default COLOR_CLASSES;
