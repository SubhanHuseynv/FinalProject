import { useEffect, useRef } from 'react';

export const useLazyLoad = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    // Create Intersection Observer for lazy loading
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            const dataSrc = img.getAttribute('data-src');
            if (dataSrc) {
              img.src = dataSrc;
              img.removeAttribute('data-src');
              img.classList.remove('lazy-img');
              observerRef.current.unobserve(img);
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    // Observe all lazy images
    const lazyImages = document.querySelectorAll('.lazy-img[data-src]');
    lazyImages.forEach((img) => {
      observerRef.current.observe(img);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Re-observe when route changes
  useEffect(() => {
    const handleRouteChange = () => {
      setTimeout(() => {
        const lazyImages = document.querySelectorAll('.lazy-img[data-src]');
        lazyImages.forEach((img) => {
          if (observerRef.current) {
            observerRef.current.observe(img);
          }
        });
      }, 100);
    };

    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);
};
