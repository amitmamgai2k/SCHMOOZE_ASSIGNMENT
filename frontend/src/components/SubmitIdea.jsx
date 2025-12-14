import React, { useState } from 'react';
import axios from 'axios';
import { Send, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SubmitIdea = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/ideas', { title, description });
            navigate(`/ideas/${res.data._id}`);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Failed to analyze idea. Please check if the backend is running.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="glass-panel p-8 max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                Validate Your Startup Idea
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-gray-300 mb-2 font-medium">Startup Name / Title</label>
                    <input
                        type="text"
                        className="w-full bg-dark-lighter border border-gray-700/50 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-all focus:ring-1 focus:ring-primary/50"
                        placeholder="e.g., AI-Powered Pet Sitter"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-300 mb-2 font-medium">Idea Description</label>
                    <textarea
                        className="w-full bg-dark-lighter border border-gray-700/50 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-all focus:ring-1 focus:ring-primary/50"
                        placeholder="Describe your solution, target audience, and problem..."
                        rows="4"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full btn-primary flex justify-center items-center space-x-2 py-3 text-lg group"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            <span>Analyzing with AI...</span>
                        </>
                    ) : (
                        <>
                            <span>Validate Idea</span>
                            <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default SubmitIdea;
