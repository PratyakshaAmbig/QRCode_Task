const express = require("express");
const { createEvent, scanEvent } = require("../controllers/eventController");

const router = express.Router();


router.post('/create', createEvent);
router.post('/scan/:id', scanEvent);

module.exports = router;