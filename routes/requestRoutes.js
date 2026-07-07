const express = require("express");

const router = express.Router();

const Request =
require("../models/Request");



// Save Request

router.post("/", async (req, res) => {

try {

const request =
new Request(req.body);

await request.save();

res.json({
message: "Request saved successfully"
});

}

catch (error) {

res.status(500).json({

error: "Failed to save request"

});

}

});



module.exports = router;

// Get All Requests

router.get("/", async (req, res) => {

try {

const requests =
await Request.find()
.sort({ date: -1 });

res.json(requests);

}

catch (error) {

res.status(500).json({

error: "Failed to fetch requests"

});

}

});