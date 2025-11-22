
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-rift-900 border-t border-white/10 py-8 md:py-12">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-4 md:mb-6">
          <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-widest">
            RIFT<span className="text-amber-500">BOUND</span>
          </span>
        </div>
        
        <div className="space-y-2 text-xs md:text-sm text-gray-600">
          <p className="text-gray-500 font-medium pt-2">
             Nguồn bài viết bởi <span className="text-amber-600/80">Nam Daniel</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
