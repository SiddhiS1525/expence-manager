const router = require("express").Router();
const auth = require("../middleware/auth");
const expenseCtrl = require("../controllers/expenseController");

router.post("/", auth, expenseCtrl.create);
router.get("/", auth, expenseCtrl.getAll);
router.get("/:id", auth, expenseCtrl.getOne);
router.put("/:id", auth, expenseCtrl.update);
router.delete("/:id", auth, expenseCtrl.delete);

module.exports = router;
