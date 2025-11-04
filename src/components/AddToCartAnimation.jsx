import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AddToCartAnimation = ({ isAnimating, productImage, productName }) => {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    if (isAnimating) {
      setShowAnimation(true);
      const timer = setTimeout(() => setShowAnimation(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  return (
    <AnimatePresence>
      {showAnimation && (
        <motion.div
          initial={{ opacity: 0, scale: 0.3, y: 100 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.3, 1.1, 1, 0.8],
            y: [100, -20, -80, -120],
            x: [0, 50, 100, 150],
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="fixed top-24 right-4 md:right-20 z-50 pointer-events-none"
        >
          <motion.div
            className="bg-primary text-white rounded-lg shadow-2xl p-3 md:p-4 flex items-center space-x-2 md:space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <motion.img
              src={productImage}
              alt={productName}
              className="w-10 h-10 md:w-12 md:h-12 object-cover rounded border-2 border-white"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            />
            <div>
              <p className="font-semibold text-xs md:text-sm">Added to cart! 🎉</p>
              <p className="text-xs opacity-90 line-clamp-1">{productName}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddToCartAnimation;

