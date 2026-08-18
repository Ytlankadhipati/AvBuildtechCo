/**
 * Framer Motion Animation Presets & Variants
 * Calibrated with premium [0.22, 1, 0.36, 1] easing and relaxed, natural durations.
 */

export const viewportConfig = {
  once: true,
  margin: '-50px',
};

// Premium cubic-bezier curve for natural, luxurious deceleration
export const smoothEase = [0.22, 1, 0.36, 1];

// Fade & slide up for single blocks/sections
export const fadeInUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportConfig,
  transition: { duration: 0.85, ease: smoothEase },
};

// Subtle fade in
export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: viewportConfig,
  transition: { duration: 0.8, ease: smoothEase },
};

// Image zoom/fade on scroll
export const imageReveal = {
  initial: { opacity: 0, scale: 0.94 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: viewportConfig,
  transition: { duration: 1.05, ease: smoothEase },
};

// Stagger variant for parents with variants passed down
export const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: smoothEase },
  },
};

// Hero Section Sequence (Page Load) - Slower, Natural & Cinematic
export const heroBadgeVariant = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.12, ease: smoothEase },
};

export const heroHeadlineVariant = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.95, delay: 0.28, ease: smoothEase },
};

export const heroSubtextVariant = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay: 0.44, ease: smoothEase },
};

export const heroCtaVariant = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay: 0.60, ease: smoothEase },
};

export const heroLocationVariant = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.76, ease: smoothEase },
};

export const heroImageVariant = {
  initial: { opacity: 0, scale: 0.94 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 1.05, delay: 0.35, ease: smoothEase },
};

// Page Transition Preset
export const pageTransitionVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};
