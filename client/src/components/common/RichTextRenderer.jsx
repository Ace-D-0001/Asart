import React from 'react';
import DOMPurify from 'dompurify';

const RichTextRenderer = ({ htmlContent, className = '' }) => {
  if (!htmlContent) return null;

  const sanitized = DOMPurify.sanitize(htmlContent, {
    ALLOWED_TAGS: [
      'p',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'blockquote',
      'ul',
      'ol',
      'li',
      'b',
      'i',
      'strong',
      'em',
      'a',
      'br',
      'span',
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
  });

  return (
    <div
      className={`editorial-content ${className}`}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  );
};

export default RichTextRenderer;
