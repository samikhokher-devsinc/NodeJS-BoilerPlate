const express = require("express");
const countController = require("../controllers/countController");

const router = express.Router();

router.post("/", countController.createCount);
router.get("/", countController.getCounts);
router.get("/:id", countController.getCountById);
router.delete("/:id", countController.deleteCount);

module.exports = router;
