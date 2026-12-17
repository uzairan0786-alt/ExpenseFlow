
const express = require("express");
const router = express.Router();

const {
    getAdminDashboard,
    deleteAdminTransaction
} = require('../controllers/adminControllers');

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.use(protect, adminOnly);

router.get("/dashboard", getAdminDashboard);
router.delete("/transactions/:id", deleteAdminTransaction);

module.exports = router;
