/** @type {import('tailwindcss').Config} */
import tailwindcssAnimate from 'tailwindcss-animate';

/**
 * Colors that page data objects feed into dynamic class names
 * (e.g. `bg-${color}-600`, `text-${color}-700`, `border-${color}-200`).
 * Tailwind's scanner cannot see the composed class name, so every colour in
 * the site's data arrays must be safelisted explicitly — otherwise the
 * element renders with no background/colour at all.
 */
const DYNAMIC_COLORS = [
  'amber',
  'blue',
  'emerald',
  'green',
  'orange',
  'purple',
  'red',
  'teal',
  'yellow',
];

/** Suffix combinations used across the knee/osteoarthritis cluster. */
const DYNAMIC_SUFFIXES = [
  'bg-{c}-50',
  'bg-{c}-100',
  'bg-{c}-600',
  'text-{c}-600',
  'text-{c}-700',
  'border-{c}-200',
];

const safelist = [];
for (const color of DYNAMIC_COLORS) {
  for (const suffix of DYNAMIC_SUFFIXES) {
    safelist.push(suffix.replace('{c}', color));
  }
}

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  safelist,
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        // Contrast-safe light tint of primary, for text and icons that sit on
        // primary/secondary surfaces (e.g. `text-primary-fixed` on the green
        // CTA card). Without this entry the class compiles to nothing.
        'primary-fixed': 'hsl(var(--primary-fixed))',
        // Deeper primary tint used as a gradient midpoint for card depth.
        'primary-container': 'hsl(var(--primary-container))',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
