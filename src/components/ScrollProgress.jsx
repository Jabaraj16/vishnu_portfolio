import { motion, useScroll } from 'framer-motion';
import { useEffect, useState } from 'react';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const [scaleX, setScaleX] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      setScaleX(latest);
    });
  }, [scrollYProgress]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 z-[60] origin-left"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
