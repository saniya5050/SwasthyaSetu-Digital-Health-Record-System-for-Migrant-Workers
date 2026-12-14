// ================= IMPORTS =================
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");
const MigrantProfile = require("../models/migrantProfile");
const Doctor = require("../models/doctorModel");

const { validLicenses } = require("../data/validDoctorLicense");

// ================= MIGRANT REGISTER =================
const QRCode = require("qrcode");

const register = async (req, res) => {
  try {
    let {
      username,
      password,
      role,
      name,
      gender,
      dob,
      age,
      aadhaar,
      bloodGroup,
      disorder,
      domicile,
      currentAddress,
      otpVerified
    } = req.body;

    if (!username || !password || !role) {
      return res.status(400).json({
        message: "Username, password and role are required"
      });
    }

    if (aadhaar) {
      aadhaar = String(aadhaar).replace(/\D/g, "");
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists ❌"
      });
    }

    // ✅ Aadhaar check
    if (role === "migrant") {
      if (!aadhaar || aadhaar.length !== 12) {
        return res.status(400).json({
          message: "Valid Aadhaar required ❌"
        });
      }

      if (!otpVerified) {
        return res.status(400).json({
          message: "OTP verification required ❌"
        });
      }

      // 🔴 CHECK if Aadhaar already exists
      const existingAadhaar = await MigrantProfile.findOne({ aadhaar });
      if (existingAadhaar) {
        return res.status(400).json({
          message: "Aadhaar already registered ❌"
        });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ create user
    const newUser = new User({
      username,
      password: hashedPassword,
      role
    });

    await newUser.save();

    let qrCode = null;

    // ✅ create migrant profile
    if (role === "migrant") {

      const qrData = `http://localhost:3000/patient/${newUser._id}`;
      qrCode = await QRCode.toDataURL(qrData);

      const profile = new MigrantProfile({
        userId: newUser._id,
        name,
        gender,
        dob,
        age,
        aadhaar,
        bloodGroup,
        disorder,
        domicile,
        currentAddress,
        qrCode
      });

      await profile.save();
    }

    res.status(201).json({
      message: "User registered successfully ✅",
      userId: newUser._id,
      name,
      qrCode
    });

  } catch (err) {
    console.log("REGISTER ERROR:", err);

    // 🔴 ROLLBACK USER if profile fails
    if (err.code === 11000) {
      return res.status(400).json({
        message: "Duplicate data (Aadhaar/Username) ❌"
      });
    }

    res.status(500).json({
      message: "Server error ❌",
      error: err.message
    });
  }
};
// ================= DOCTOR REGISTER =================
const registerDoctor = async (req, res) => {
  try {
    const {
      name,
      username,
      password,
      licenseId,
      mobile,
      specialization,
      pincode,
      district,
      state,
      hospitalAddress
    } = req.body;

    // ✅ validate
    if (!username || !password || !licenseId) {
      return res.status(400).json({
        message: "Required fields missing ❌"
      });
    }

    // ✅ check license
    const cleanLicense = licenseId.trim().toUpperCase();

if (!validLicenses.includes(cleanLicense)) {
  return res.status(400).json({
    message: "Invalid License ID ❌"
  });
}

    // ✅ check username
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({
        message: "Username already used ❌"
      });
    }

    // ✅ hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ create user
    const newUser = await User.create({
      username,
      password: hashedPassword,
      role: "doctor"
    });

    try {
      // ✅ create doctor
    await Doctor.create({
  userId: newUser._id,
  name,
  licenseId: cleanLicense,  // ✅ use cleaned value
  mobile,
  specialization,
  pincode,
  district,
  state,
  hospitalAddress,
  status: "pending"
});

    } catch (err) {
      // 🔥 ROLLBACK USER if doctor fails
      await User.findByIdAndDelete(newUser._id);
      throw err;
    }

    res.status(201).json({
      message: "Doctor registered, waiting for approval ⏳"
    });

  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
// ================= LOGIN =================
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log("USERNAME:", username);

    // 🔹 find user
    const user = await User.findOne({ username });

    console.log("USER FOUND:", user);

    if (!user) {
      return res.status(400).json({ message: "User not found ❌" });
    }

    // 🔹 check password
    const isMatch = await bcrypt.compare(password, user.password);

    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials ❌" });
    }

    // 🔹 doctor status check
    if (user.role === "doctor") {
      const doctor = await Doctor.findOne({ userId: user._id });

      if (!doctor) {
        return res.status(400).json({ message: "Doctor profile missing ❌" });
      }

      if (doctor.status === "pending") {
        return res.status(403).json({
          message: "Wait for admin approval ⏳"
        });
      }

      if (doctor.status === "rejected") {
        return res.status(403).json({
          message: "Rejected by admin ❌"
        });
      }
    }

    // 🔹 generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 🔹 send response
    res.json({
      token,
      role: user.role,
      userId: user._id
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error ❌" });
  }
};
 

// ================= EXPORT =================
module.exports = {
  register,
  registerDoctor,
  login
};