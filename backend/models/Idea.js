const mongoose = require('mongoose');

const IdeaSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    aiAnalysis: {
        problem: String,
        customer: String,
        market: String,
        competitors: [String],
        tech_stack: [String],
        risk_level: String,
        profitability_score: Number,
        justification: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Idea', IdeaSchema);
