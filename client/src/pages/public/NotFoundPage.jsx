import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../../components/common/Button';

const NotFoundPage = () => {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 pt-24 pb-16">
      <span className="font-mono text-xs uppercase tracking-super-wide text-fg-subtle mb-4">
        404 — Void
      </span>
      <h1 className="font-display text-5xl sm:text-6xl text-fg font-normal tracking-tightest mb-4">
        Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-fg-muted max-w-md mb-8 leading-relaxed font-normal">
        The architectural page or archive resource you are seeking does not exist or has been relocated within the portfolio.
      </p>
      <Link to="/">
        <Button variant="primary" icon={ArrowLeft}>
          Return to Portfolio
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
