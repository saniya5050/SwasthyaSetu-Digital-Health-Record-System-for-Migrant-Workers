import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import responsive from "./responsive";

const DoctorReg = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    licenseId: "",
    mobile: "",
    specialization: "",
hospitalId: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});


  // ── hospitals state ───────────────────────
  const [hospitals, setHospitals] = useState([]);
  const [hospitalsLoading, setHospitalsLoading] = useState(true);
useEffect(() => {
  const fetchHospitals = async () => {
    try {
      const res = await axios.get("http://localhost:7001/api/hospitals");

      console.log("API RESPONSE:", res.data);

setHospitals(res.data.data);
    } catch (err) {
      console.error("Error fetching hospitals:", err); // ✅ NOW VALID
    } finally {
      setHospitalsLoading(false);
    }
  };

  fetchHospitals();
}, []);

  // ── handlers ─────────────────────────────
  const handleChange = (e) => {
  const { name, value, type, checked } = e.target;

  console.log("CHANGE:", name, value); // ✅ DEBUG AFTER DESTRUCTURING

  setForm((prev) => ({
    ...prev,
    [name]: type === "checkbox" ? checked : value,
  }));
};

  // ── validation ────────────────────────────
  const validate = () => {
    let err = {};
    if (!form.name.match(/^[A-Za-z ]{3,}$/)) err.name = "Enter valid full name";
    if (!form.username.match(/^[A-Za-z0-9_]{6,}$/))
      err.username = "Username must be at least 6 characters";
    if (
      !form.password.match(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
      )
    )
      err.password =
        "Password must contain uppercase, lowercase, number & special character -A-Z, a-z, 0-9, @$!%*?&";
    if (!form.licenseId.match(/^[A-Z0-9]{6,12}$/))
      err.licenseId = "Enter valid Doctor License ID";
    if (!/^\d{10}$/.test(form.mobile)) err.mobile = "Mobile number must be 10 digits";
    if (!form.specialization) err.specialization = "Specialization required";
if (!form.hospitalId) err.hospitalId = "Select your hospital";
    if (!form.consent) err.consent = "Consent is mandatory";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ── submit ───────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      
      console.log("FORM DATA BEFORE SEND:", form);
      const res = await axios.post(
  "http://localhost:7001/api/auth/doctor-register",
  form
);

alert(res.data.message);

// ✅ optional: display doctor info in console
console.log("Registered Doctor:", res.data.doctor);

// ✅ then navigate
navigate("/login");
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Error ❌");
    }
  };

  // ── styles ───────────────────────────────
  const styles = {
    page: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#f0f2f5",
    },
    card: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      width: "400px",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
    },
    form: {
      display: "flex",
      flexDirection: "column",
    },
    input: {
      marginBottom: "15px",
      padding: "10px",
      borderRadius: "5px",
      border: "1px solid #ccc",
      fontSize: "16px",
    },
    checkbox: {
      marginBottom: "15px",
      fontSize: "14px",
    },
    button: {
      padding: "10px",
      borderRadius: "5px",
      border: "none",
      backgroundColor: "#007bff",
      color: "#fff",
      fontSize: "16px",
      cursor: "pointer",
    },
    error: {
      color: "red",
      fontSize: "12px",
      marginBottom: "10px",
    },
  };

  // ── render ───────────────────────────────
  return (
    <>
      <style>{responsive}</style>
      <div style={styles.page}>
        <div className="reg-card" style={styles.card}>
          <h2 style={styles.title}>Doctor Registration Form</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
            />
            <p style={styles.error}>{errors.name}</p>

            {/* Username */}
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              style={styles.input}
            />
            <p style={styles.error}>{errors.username}</p>

            {/* Password */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
            />
            <p style={styles.error}>{errors.password}</p>

            {/* License ID */}
            <input
              type="text"
              name="licenseId"
              placeholder="License ID"
              value={form.licenseId}
              onChange={handleChange}
              style={styles.input}
            />
            <p style={styles.error}>{errors.licenseId}</p>

            {/* Mobile */}
            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={form.mobile}
              onChange={handleChange}
              style={styles.input}
            />
            <p style={styles.error}>{errors.mobile}</p>

            {/* Specialization */}
            <input
              type="text"
              name="specialization"
              placeholder="Specialization"
              value={form.specialization}
              onChange={handleChange}
              style={styles.input}
            />
            <p style={styles.error}>{errors.specialization}</p>

            {/* Hospital Dropdown */}
        

<select
  name="hospitalId"
  value={form.hospitalId}
  onChange={handleChange}   // ✅ USE COMMON HANDLER
  style={styles.input}
>
  <option value="">-- Select Hospital --</option>

  {hospitals.map((h) => (
    <option key={h._id} value={h._id}>
      {h.name} — {h.city}
    </option>
  ))}
</select>



<p style={styles.error}>{errors.hospitalId}</p>
            {/* Consent */}
            <label style={styles.checkbox}>
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
              />
              &nbsp;I agree to share my data with Government Authorities
            </label>
            <p style={styles.error}>{errors.consent}</p>

            <button type="submit" style={styles.button}>
              Register
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default DoctorReg;