const User = require("../models/User");
const Transaction = require("../models/Transaction");

const getAdminDashboard = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalTransactions = await Transaction.countDocuments();

        const transactions = await Transaction.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        const totalIncome = await Transaction.aggregate([
            { $match: { type: "income" } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        const totalExpense = await Transaction.aggregate([
            { $match: { type: "expense" } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalTransactions,
                totalIncome: totalIncome[0]?.total || 0,
                totalExpense: totalExpense[0]?.total || 0
            },
            users,
            transactions
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteAdminTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findByIdAndDelete(
            req.params.id
        );

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            message: "Transaction deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getAdminDashboard,
    deleteAdminTransaction
};
