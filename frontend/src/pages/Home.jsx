import React from 'react';
import SubmitIdea from '../components/SubmitIdea';
import IdeaList from '../components/IdeaList';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
       <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-4 p-2">
            AI Startup Validator
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Get instant, AI-powered feedback on your startup ideas. Analyze market fit, competition, and profitability in seconds.
            </p>
      </header>

      <SubmitIdea />

      <div className="mt-16">
        <h3 className="text-2xl font-bold mb-6 flex items-center space-x-2">
            <span className="w-2 h-8 bg-primary rounded-full"></span>
            <span>Recent Validations</span>
        </h3>
        <IdeaList />
      </div>
    </div>
  );
};

export default Home;
