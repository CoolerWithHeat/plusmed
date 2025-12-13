

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const winHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const percent = (scrollTop / winHeight) * 100;
      setScrollPercent(percent);
      setIsVisible(scrollTop > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      onClick={scrollToTop}
      className={cn(
        'fixed right-5 bottom-10 z-[10000] cursor-pointer transition-all duration-300',
        isVisible
          ? 'opacity-100 visible translate-y-0'
          : 'opacity-0 invisible translate-y-11'
      )}
    >
      <div className="relative w-12 h-12 rounded-full  bg-primary dark:bg-white transition-colors shadow-xl">
        <ChevronUp
          className="absolute inset-0 m-auto w-5 h-5 text-primary dark:text-primary"
          strokeWidth={2.5}
        />
        <svg
          className="absolute top-0 left-0 w-full h-full rotate-[-90deg]"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            strokeWidth="5"
            className="stroke-current text-gray-100 fill-none"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            strokeWidth="5"
            className="stroke-current text-primary fill-none transition-all duration-300"
            strokeDasharray="282.6"
            strokeDashoffset={282.6 - (scrollPercent / 100) * 282.6 || 0}
          />
        </svg>
      </div>
    </div>
  );
}
