const Budget = require("../models/Budget");

const getBudgets = async (req, res) => {
    try {
        const budgets = await Budget.find({
            user: req.user._id
        }).sort({ year: -1, month: -1 });

        res.json(budgets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addBudget = async (req, res) => {
    try {
        const { category, limit, month, year } = req.body;

        if (!category || limit === undefined || month === undefined || year === undefined) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const numericLimit = Number(limit);
        const numericMonth = Number(month);
        const numericYear = Number(year);

        if (!Number.isFinite(numericLimit) || numericLimit <= 0) {
            return res.status(400).json({ message: "Budget must be greater than zero" });
        }

        if (!Number.isInteger(numericMonth) || numericMonth < 1 || numericMonth > 12) {
            return res.status(400).json({ message: "Invalid month" });
        }

        if (!Number.isInteger(numericYear) || numericYear < 2000 || numericYear > 2100) {
            return res.status(400).json({ message: "Invalid year" });
        }

        const budget = await Budget.create({
            user: req.user._id,
            category,
            limit: numericLimit,
            month: numericMonth,
            year: numericYear
        });

        res.status(201).json(budget);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Budget already exists for this category and month"
            });
        }

        res.status(500).json({ message: error.message });
    }
};

const deleteBudget = async (req, res) => {
    try {
        const budget = await Budget.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!budget) {
            return res.status(404).json({ message: "Budget not found" });
        }

        res.json({ message: "Budget deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getBudgets, addBudget, deleteBudget };
