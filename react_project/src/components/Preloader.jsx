import React, { useEffect, useState } from 'react';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide preloader when page is loaded
    const handleLoad = () => {
      setTimeout(() => {
        setIsLoading(false);
        const preloader = document.getElementById('preloader');
        if (preloader) {
          preloader.style.opacity = '0';
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 500);
        }
      }, 500);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  if (!isLoading) return null;

  return (
    <div id="preloader">
      <div id="ctn-preloader" className="ctn-preloader">
        <div className="icon">
          <img src="/images/loader.svg" alt="" className="m-auto d-block" width="60" />
        </div>
        <div className="txt-loading">
          <span data-text-preloader="j" className="letters-loading">j</span>
          <span data-text-preloader="o" className="letters-loading">o</span>
          <span data-text-preloader="b" className="letters-loading">b</span>
          <span data-text-preloader="i" className="letters-loading">i</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
