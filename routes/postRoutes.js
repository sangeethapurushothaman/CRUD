const express = require("express");
const router = express.Router();

const { createData } = require("../controllers/dataController");

router.post("/api/posts", createData);

module.exports = router;