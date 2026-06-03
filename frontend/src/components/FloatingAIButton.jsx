import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingAIButton = ({ onClick }) => {
  return (
    <motion.button 
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 group rounded-full overflow-hidden shadow-lg shadow-black/20"
    >
      {/* Spinning Rainbow Background */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] aspect-square bg-[conic-gradient(#ff0000,#ff7f00,#ffff00,#00ff00,#0000ff,#4b0082,#9400d3,#ff0000)] animate-[spin_3s_linear_infinite]" />
      
      {/* Inner Matte Black Content */}
      <div className="relative m-[2px] bg-accent px-5 py-3 rounded-full flex items-center gap-2 text-canvas font-medium text-sm transition-colors duration-300">
        <div className="p-1 bg-canvas/10 rounded-full group-hover:bg-canvas/20 transition-colors">
          <Sparkles size={16} className="text-canvas" />
        </div>
        Generate Quiz
      </div>
    </motion.button>
  );
};

export default FloatingAIButton;
