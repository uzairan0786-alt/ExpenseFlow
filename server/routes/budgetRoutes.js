const express = require("express");
const router = express.Router();

const {
    getBudgets,
    addBudget,
    deleteBudget
} = require("../controllers/budgetController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", getBudgets);
router.post("/", addBudget);
router.delete("/:id", deleteBudget);

module.exports = router;
