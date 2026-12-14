import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import responsive from "./responsive";

const WorkerReg = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    gender: "",
    dob: "",
    age: "",
    aadhaar: "",
    bloodGroup: "",
    disorder: "",
    domicile: "",
    currentAddress: "",
    consent: false,
  });

  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // AGE CALCULATION
  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let updatedForm = {
      ...form,
      [name]: type === "checkbox" ? checked : value,
    };

    if (name === "dob") updatedForm.age = calculateAge(value);

    setForm(updatedForm);
  };

  // SEND OTP
  const sendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:7001/api/otp/send", {
        aadhaar: form.aadhaar,
      });

      alert("OTP Sent: " + res.data.otp);
    } catch (err) {
      alert("Failed to send OTP");
    }
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:7001/api/otp/verify", {
        aadhaar: form.aadhaar,
        otp: otp,
      });

      alert(res.data.message);
      setOtpVerified(true);
    } catch (err) {
      alert("Invalid OTP ❌");
    }
  };

  // VALIDATION
  const validate = () => {
    let err = {};

    if (!form.name.match(/^[A-Za-z ]{3,}$/))
      err.name = "Enter valid full name";

    if (!form.username.match(/^[A-Za-z0-9_]{6,}$/))
      err.username = "Username must be at least 6 characters";

    if (
      !form.password.match(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
      )
    )
      err.password = "Weak password";

    if (!form.gender) err.gender = "Gender required";

    if (!form.dob) err.dob = "DOB required";
    else if (form.age < 18 || form.age > 60)
      err.dob = "Age must be between 18 and 60";

    if (!/^\d{12}$/.test(form.aadhaar))
      err.aadhaar = "Invalid Aadhaar";

    if (!form.bloodGroup)
      err.bloodGroup = "Select blood group";

    if (!/^\d{6,12}$/.test(form.domicile))
      err.domicile = "Invalid domicile";

    if (!form.currentAddress.trim() || form.currentAddress.length < 10)
      err.currentAddress = "Enter valid address";

    if (!form.consent)
      err.consent = "Consent required";

    if (!otpVerified)
      err.otp = "Please verify OTP";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      console.log("Sending:", form.aadhaar, form.domicile);


      // REGISTER
const response = await axios.post("http://localhost:7001/api/auth/register", {
  ...form,
  role: "migrant",          // ✅ ADD THIS
  otpVerified: otpVerified
});

const userId = response.data.userId;
const name = response.data.name;
const qrCode = response.data.qrCode;

// ✅ STORE EVERYTHING
localStorage.setItem("userId", userId);
localStorage.setItem("name", name);
localStorage.setItem("qrCode", qrCode);

// ✅ NAVIGATE
navigate("/worker-qr");

    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Registration Failed ❌");
    }
  };
  return (
    <>
      <style>{responsive}</style>

      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={styles.title}>Workers Registration Form</h2>

          <form onSubmit={handleSubmit} style={styles.form}>

            {/* NAME */}
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} style={styles.input} />
            <p style={styles.error}>{errors.name}</p>

            {/* USERNAME */}
            <input name="username" placeholder="Username" value={form.username} onChange={handleChange} style={styles.input} />
            <p style={styles.error}>{errors.username}</p>

            {/* PASSWORD */}
            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                style={styles.input}
              />
              <span onClick={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                👁️
              </span>
            </div>
            <p style={styles.error}>{errors.password}</p>

            {/* GENDER */}
            <select name="gender" value={form.gender} onChange={handleChange} style={styles.select}>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <p style={styles.error}>{errors.gender}</p>

            {/* DOB */}
            <input type="date" name="dob" value={form.dob} onChange={handleChange} style={styles.input} />
            <p style={styles.error}>{errors.dob}</p>

            {/* AGE */}
            <input value={form.age} disabled placeholder="Age" style={styles.input} />

            {/* AADHAAR */}
<input
  name="aadhaar"
  value={form.aadhaar}
  onChange={handleChange}
  disabled={otpVerified}   // ✅ ADD THIS
/>
            <p style={styles.error}>{errors.aadhaar}</p>

            {/* OTP */}
            <button type="button" onClick={sendOtp} style={styles.button}>Send OTP</button>

            <input placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} style={styles.input} />

            <button type="button" onClick={verifyOtp} style={styles.button}>Verify OTP</button>
            <p style={styles.error}>{errors.otp}</p>

            {/* BLOOD GROUP */}
            <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} style={styles.select}>
              <option value="">Blood Group</option>
              <option>A+</option><option>B+</option><option>O+</option>
            </select>
            <p style={styles.error}>{errors.bloodGroup}</p>

            {/* DISORDER */}
            <input name="disorder" placeholder="Physical Disorder" value={form.disorder} onChange={handleChange} style={styles.input} />

            {/* DOMICILE */}
            <input name="domicile" placeholder="Domicile Number" value={form.domicile} onChange={handleChange} style={styles.input} />
            <p style={styles.error}>{errors.domicile}</p>

            {/* ADDRESS */}
            <textarea name="currentAddress" placeholder="Address" value={form.currentAddress} onChange={handleChange} style={styles.textarea} />
            <p style={styles.error}>{errors.currentAddress}</p>

            {/* CONSENT */}
            <label style={styles.checkbox}>
              <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} />
              I agree
            </label>

            <button type="submit" style={styles.button}>Register</button>

          </form>
        </div>
      </div>
    </>
  );
};

const styles = {
  page: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" },
  card: { width: "400px", padding: "20px", background: "white", borderRadius: "10px" },
  form: { display: "flex", flexDirection: "column", gap: "5px" },
  input: { padding: "10px" },
  select: { padding: "10px" },
  textarea: { padding: "10px" },
  button: { padding: "10px", background: "#5d8aa8", color: "white", border: "none" },
  error: { color: "red", fontSize: "12px" },
  checkbox: { fontSize: "13px" },
  passwordWrapper: { position: "relative" },
  eyeIcon: { position: "absolute", right: "10px", top: "10px", cursor: "pointer" }
};

export default WorkerReg;