export const pageBlockAnimation = {
  hidden: {
    y: 10,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      ease: 'easeInOut',
      duration: 0.35,
      delay: 0.2,
    },
  },
}

export const springAnimation = {
  scale: 0.8,
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 10,
  },
}

export const pageAnimation = {
  initial: { opacity: 0, translateY: 20 },
  animate: { opacity: 1, translateY: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
}
