const express = require("express");
const router = express.Router();

const processData = require("../utils/processData");

router.post("/", (req, res) => {

    try {

        const { data } = req.body;

        if (!Array.isArray(data)) {
            return res.status(400).json({
                message: "data should be an array"
            });
        }

        const result = processData(data);

        res.status(200).json(result);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;