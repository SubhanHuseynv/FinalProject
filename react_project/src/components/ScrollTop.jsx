import React, { useEffect } from 'react';

const ScrollTop = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.querySelector('.scroll-top');
      if (window.scrollY > 200) {
        scrollTop?.classList.add('show');
      } else {
        scrollTop?.classList.remove('show');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button className="scroll-top" onClick={scrollToTop}>
      <i className="bi bi-arrow-up-short"></i>
    </button>
  );
};

export default ScrollTop;
