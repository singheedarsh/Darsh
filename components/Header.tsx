
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-violet-500">
        AI Style Studio
      </h1>
      <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
        Virtual Style Try-On with AI
      </p>
    </header>
  );
};

export default Header;
