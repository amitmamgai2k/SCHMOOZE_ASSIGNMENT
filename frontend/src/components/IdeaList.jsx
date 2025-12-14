import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, AlertTriangle } from 'lucide-react';

const IdeaList = () => {
    const [ideas, setIdeas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchIdeas = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/ideas');
                setIdeas(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchIdeas();
    }, []);

    if (loading) return <div className="text-center py-10">Loading ideas...</div>;

    if (ideas.length === 0) return <div className="text-center text-gray-400 py-10">No ideas validated yet. Be the first!</div>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
                <Link to={`/ideas/${idea._id}`} key={idea._id} className="glass-panel p-6 hover:border-primary/50 transition-all hover:translate-y-[-2px] group block">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="font-bold text-xl line-clamp-1 group-hover:text-primary transition-colors">{idea.title}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            idea.aiAnalysis?.profitability_score >= 80 ? 'bg-green-500/20 text-green-400' :
                            idea.aiAnalysis?.profitability_score >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                        }`}>
                            {idea.aiAnalysis?.profitability_score || 0}/100
                        </span>
                    </div>

                    <p className="text-gray-400 line-clamp-3 mb-4 text-sm">
                        {idea.description}
                    </p>

                    <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-700/50 mt-auto">
                        <div className="flex items-center space-x-1 text-gray-300">
                           <AlertTriangle size={14} className={
                               idea.aiAnalysis?.risk_level === 'High' ? 'text-red-400' :
                               idea.aiAnalysis?.risk_level === 'Medium' ? 'text-yellow-400' : 'text-green-400'
                           } />
                           <span>{idea.aiAnalysis?.risk_level} Risk</span>
                        </div>
                         <div className="flex items-center space-x-1 text-primary">
                           <span>View Report</span>
                           <ArrowRight size={14} />
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default IdeaList;
