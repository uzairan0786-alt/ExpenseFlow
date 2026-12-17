
const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");

const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.user._id
        }).sort({ date: -1 });

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addTransaction = async (req, res) => {
    try {
        const { title, amount, type, category, date, description } = req.body;

        if (!title || !category || !type || amount === undefined) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        if (!["income", "expense"].includes(type)) {
            return res.status(400).json({
                message: "Invalid transaction type"
            });
        }

        const transaction = await Transaction.create({
            user: req.user._id,
            title: title.trim(),
            amount: Number(amount),
            type,
            category,
            date: date || new Date(),
            description: description || ""
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTransaction = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID" });
        }

        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        const { title, amount, type, category, date, description } = req.body;

        if (amount !== undefined &&
            (!Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
            return res.status(400).json({ message: "Invalid amount" });
        }

        if (type !== undefined && !["income", "expense"].includes(type)) {
            return res.status(400).json({ message: "Invalid transaction type" });
        }

        if (title !== undefined) transaction.title = title.trim();
        if (amount !== undefined) transaction.amount = Number(amount);
        if (type !== undefined) transaction.type = type;
        if (category !== undefined) transaction.category = category;
        if (date !== undefined) transaction.date = date;
        if (description !== undefined) transaction.description = description;

        await transaction.save();
        res.json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteTransaction = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid transaction ID" });
        }

        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction
};
