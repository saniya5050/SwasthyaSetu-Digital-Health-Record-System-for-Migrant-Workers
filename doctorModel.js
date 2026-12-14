const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  },

  name: {
    type: String,
    required: true
  },

  licenseId: {
    type: String
    // ❌ REMOVE unique for now (important)
  },

  mobile: String,
  specialization: String,
  pincode: String,
  district: String,
  state: String,
  hospitalAddress: String,

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);