import React from 'react';
import Layout from './Layout';

const PageTemplate = ({ children, title }) => {
  React.useEffect(() => {
    document.title = title || 'Jobi - Responsive Job Board React Template';
  }, [title]);

  return <Layout>{children}</Layout>;
};

export default PageTemplate;
