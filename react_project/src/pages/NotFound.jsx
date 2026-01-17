import React from 'react';
import Layout from './Layout';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <Layout>
      <div className="container pt-200 pb-150 text-center">
        <h1>404</h1>
        <p>Page Not Found</p>
        <Link to="/" className="btn-one">Go Home</Link>
      </div>
    </Layout>
  );
};

export default NotFound;
