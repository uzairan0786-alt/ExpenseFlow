const Transaction = require("../models/Transaction");

const getDashboard = async (req, res) => {
    try {
        const userId = req.user._id;
        const now = new Date();
        const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);

        const transactions = await Transaction.find({
            user: userId,
            date: { $gte: startDate, $lt: endDate }
        }).sort({ date: -1 });

        const income = transactions
            .filter(item => item.type === "income")
            .reduce((total, item) => total + item.amount, 0);

        const expense = transactions
            .filter(item => item.type === "expense")
            .reduce((total, item) => total + item.amount, 0);

        const categoryData = {};

        transactions
            .filter(item => item.type === "expense")
            .forEach(item => {
                categoryData[item.category] =
                    (categoryData[item.category] || 0) + item.amount;
            });

        const categories = Object.entries(categoryData).map(
            ([category, amount]) => ({ category, amount })
        );

        const recentTransactions = await Transaction.find({
            user: userId
        }).sort({ date: -1 }).limit(5);

        res.json({
            income,
            expense,
            balance: income - expense,
            categories,
            recentTransactions
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboard };
