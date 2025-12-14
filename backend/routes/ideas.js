const express = require('express');
const router = express.Router();
const Idea = require('../models/Idea');
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key', // Fallback for testing
});

// Mock AI function for development/demo if no key
const mockAIAnalysis = async (title, description) => {
    return {
        problem: `Analyzed problem for ${title}`,
        customer: "Target Audience: Young Professionals",
        market: "Growing market with high potential",
        competitors: ["Competitor A - Strong brand", "Competitor B - Low price", "Competitor C - Niche focus"],
        tech_stack: ["React", "Node.js", "MongoDB", "TailwindCSS"],
        risk_level: "Medium",
        profitability_score: 85,
        justification: "Strong concept but crowded market."
    };
};

// Generate AI Report
const generateAIReport = async (title, description) => {
     if (!process.env.OPENAI_API_KEY) return mockAIAnalysis(title, description);

    try {
        const prompt = `You are an expert startup consultant. Analyze the given startup idea and return a structured JSON object with the fields: problem, customer, market, competitor, tech_stack, risk_level, profitability_score, justification.
        Rules:
        - Keep answers concise and realistic.
        - 'competitor' should contain exactly 3 competitors with one-line differentiation each.
        - 'tech_stack' should be 4–6 practical technologies for MVP.
        - 'profitability_score' must be an integer between 0–100.
        Return ONLY JSON.
        Input: { "title": "${title}", "description": "${description}" }`;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a helpful assistant that outputs JSON." }, { role: "user", content: prompt }],
            model: "gpt-3.5-turbo",
            response_format: { type: "json_object" },
        });

        return JSON.parse(completion.choices[0].message.content);
    } catch (error) {
        console.error("AI Error:", error);
         // Fallback to mock if API fails
        return mockAIAnalysis(title, description);
    }
};

// POST /ideas - Create and Analyze
router.post('/', async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || !description) return res.status(400).json({ message: "Title and description required" });

        // Trigger AI Analysis
        const aiResults = await generateAIReport(title, description);

        const newIdea = new Idea({
            title,
            description,
            aiAnalysis: aiResults
        });

        const savedIdea = await newIdea.save();
        res.status(201).json(savedIdea);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
});

// GET /ideas - List all
router.get('/', async (req, res) => {
    try {
        const ideas = await Idea.find().sort({ createdAt: -1 });
        res.status(200).json(ideas);
    } catch (err) {
        res.status(500).json(err);
    }
});

// GET /ideas/:id - Get specific
router.get('/:id', async (req, res) => {
    try {
        const idea = await Idea.findById(req.params.id);
        if (!idea) return res.status(404).json({ message: "Idea not found" });
        res.status(200).json(idea);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
