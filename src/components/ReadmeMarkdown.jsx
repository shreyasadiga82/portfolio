import React from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';

const ReadmeMarkdown = ({ markdown }) => {
  if (!markdown) return null;
  return (
    <div className="readme-markdown">
      <ReactMarkdown rehypePlugins={[rehypeSanitize]}>{markdown}</ReactMarkdown>
    </div>
  );
};

export default ReadmeMarkdown;
