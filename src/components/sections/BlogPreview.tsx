import React from 'react';

const BlogPreview: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          <span className="text-gradient">最新博客</span>
        </h2>
        <p className="text-center text-dark-text-secondary">Blog preview coming soon...</p>
      </div>
    </section>
  );
};

export default BlogPreview;