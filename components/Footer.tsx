import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-card border-t border-border mt-16"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center justify-center space-x-2 mb-4"
          >
            <span className="text-lg text-muted-foreground">Thanks for shopping with</span>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <Heart className="h-6 w-6 text-red-500 fill-red-500" />
            </motion.div>
            <span className="text-lg text-muted-foreground">at Parrot Fashion</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-sm text-muted-foreground"
          >
            <p>© 2025 Parrot Fashion. All rights reserved.</p>
            <p className="mt-1">Style that speaks, fashion that inspires.</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 flex justify-center space-x-6 text-xs text-muted-foreground"
          >
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Contact Us
            </a>
            <a href="#" className="hover:text-primary transition-colors duration-200">
              Size Guide
            </a>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};