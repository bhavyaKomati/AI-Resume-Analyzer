const express = require("express");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({
  dest: "uploads/"
});

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No resume uploaded"
      });
    }

    console.log("Resume received:", req.file.originalname);

    const form = new FormData();

    form.append(
      "resume",
      fs.createReadStream(req.file.path),
      {
        filename: req.file.originalname
      }
    );

    console.log("Sending resume to Python AI...");

    const response = await axios.post(
      "http://127.0.0.1:8000/analyze",
      form,
      {
        headers: form.getHeaders()
      }
    );

    console.log("Python AI response received");

    // Delete temporary uploaded file
    fs.unlink(req.file.path, () => {});

    res.json(response.data);

  } catch (error) {

    console.error("Analysis error:");

    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }

    if (req.file) {
      fs.unlink(req.file.path, () => {});
    }

    res.status(500).json({
      error: "Resume analysis failed"
    });
  }
});

app.listen(5000, "127.0.0.1", () => {
  console.log("Backend running on http://127.0.0.1:5000");
});