import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const LazyLoadHandler = () => {
  const location = useLocation();
  const observerRef = useRef(null);

  useEffect(() => {
    // Clean up previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Create new Intersection Observer for lazy loading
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
              if (observerRef.current) {
                observerRef.current.unobserve(img);
              }
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    // Observe all lazy images after a short delay
    const timer = setTimeout(() => {
      const lazyImages = document.querySelectorAll('.lazy-img[data-src]');
      lazyImages.forEach((img) => {
        if (observerRef.current) {
          observerRef.current.observe(img);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [location]);

  return null;
};

export default LazyLoadHandler;
