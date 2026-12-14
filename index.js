const express = require("express");
const cors = require("cors");
require("dotenv").config();

const dbConnect = require("./config/dbConnect");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const otpRoutes = require("./routes/otpRoutes");
const verifyRoutes = require("./routes/verifyRoutes");
const profileRoute = require("./routes/profileRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const app = express();

dbConnect();

// ✅ MIDDLEWARE FIRST
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/verify", verifyRoutes);
app.use("/api", enquiryRoutes);
app.use("/api", feedbackRoutes);
app.use("/api", profileRoute);
// ✅ TEST
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

const PORT = 7001;
app.listen(PORT, () => console.log(`Server running at ${PORT}`));