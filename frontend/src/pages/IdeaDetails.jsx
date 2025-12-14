import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle, XCircle, BarChart3, Users, Target, Code, ShieldAlert } from 'lucide-react';

const IdeaDetails = () => {
    const { id } = useParams();
    const [idea, setIdea] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchIdea = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/ideas/${id}`);
                setIdea(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchIdea();
    }, [id]);

    if (loading) return <div className="text-center py-20 text-xl">Loading Analysis...</div>;
    if (!idea) return <div className="text-center py-20 text-red-500">Idea not found</div>;

    const { aiAnalysis } = idea;

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <Link to="/" className="inline-flex items-center space-x-2 text-gray-400 hover:text-white mb-6 transition-colors">
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </Link>

            <div className="glass-panel p-8 mb-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">{idea.title}</h1>
                        <p className="text-gray-300 text-lg">{idea.description}</p>
                    </div>
                    <div className="flex flex-col items-end">
                       <div className="text-5xl font-bold mb-1 text-white">{aiAnalysis.profitability_score}<span className="text-2xl text-gray-400">/100</span></div>
                       <span className="text-sm text-gray-400 uppercase tracking-widest">Profitability Score</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Problem & Solution */}
                <div className="glass-panel p-6">
                    <div className="flex items-center space-x-3 mb-4 text-purple-400">
                        <Target size={24} />
                        <h3 className="text-xl font-semibold">Problem Analysis</h3>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{aiAnalysis.problem}</p>
                </div>

                {/* Market & Customer */}
                <div className="glass-panel p-6">
                    <div className="flex items-center space-x-3 mb-4 text-blue-400">
                        <Users size={24} />
                        <h3 className="text-xl font-semibold">Target Audience & Market</h3>
                    </div>
                     <p className="text-gray-300 leading-relaxed mb-4"><strong>Customer:</strong> {aiAnalysis.customer}</p>
                     <p className="text-gray-300 leading-relaxed"><strong>Market:</strong> {aiAnalysis.market}</p>
                </div>

                {/* Competitors */}
                <div className="glass-panel p-6">
                     <div className="flex items-center space-x-3 mb-4 text-red-400">
                        <BarChart3 size={24} />
                        <h3 className="text-xl font-semibold">Competitors</h3>
                    </div>
                    <ul className="space-y-3">
                        {aiAnalysis.competitors.map((comp, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-gray-300 bg-white/5 p-2 rounded">
                                <span className="font-mono text-gray-500">{idx + 1}.</span>
                                <span>{comp}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Tech Stack */}
                <div className="glass-panel p-6">
                     <div className="flex items-center space-x-3 mb-4 text-green-400">
                        <Code size={24} />
                        <h3 className="text-xl font-semibold">Suggested Tech Stack</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {aiAnalysis.tech_stack.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Risk & Justification */}
             <div className="glass-panel p-6 mt-6 border-l-4 border-l-yellow-500">
                 <div className="flex items-center space-x-3 mb-4 text-yellow-400">
                    <ShieldAlert size={24} />
                    <h3 className="text-xl font-semibold">Risk Analysis & Verdict</h3>
                </div>
                <div className="mb-4">
                    <span className="text-gray-400 uppercase text-sm font-bold tracking-wider">Risk Level:</span>
                    <span className={`ml-2 font-bold ${aiAnalysis.risk_level === 'High' ? 'text-red-500' : 'text-yellow-500'}`}>{aiAnalysis.risk_level}</span>
                </div>
                <p className="text-gray-300 italic">"{aiAnalysis.justification}"</p>
            </div>

        </div>
    );
};

export default IdeaDetails;
