const mongoose = require("mongoose");

// Item photos are stored inside MongoDB, so they survive restarts on free hosting
// (free hosting like Vercel or Render has no permanent disk for uploaded files).
const imageSchema = new mongoose.Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
    size: { type: Number, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Image", imageSchema);
