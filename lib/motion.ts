export const LUBB_EASE = [0.16, 1, 0.3, 1] as const;

export const LUBB_VIEWPORT = {
  once: true,
  amount: 0.18,
} as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: LUBB_EASE,
    },
  },
};

export const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};
