import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

const WorkerQR = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ get userId safely
  const userId =
    location.state?.userId || localStorage.getItem("userId");

  const qrCodeFromBackend = location.state?.qrCode;

  // ✅ always define qrValue (no condition before hooks)
  const qrValue = userId
    ? `http://localhost:3000/patient/${userId}`
    : "";

  // ❌ DO NOT put useEffect here conditionally (removed error)

  // ❌ Instead handle invalid case like this
  if (!userId && !qrCodeFromBackend) {
    return <h2 style={{ marginTop: "120px" }}>Invalid QR Data</h2>;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={styles.container}>
      <h2>Your Health QR Code</h2>

      {/* Backend QR or Generated QR */}
      {qrCodeFromBackend ? (
        <img
          src={qrCodeFromBackend}
          alt="QR Code"
          style={{ width: "220px", height: "220px" }}
        />
      ) : (
        <QRCodeCanvas value={qrValue} size={220} />
      )}

      <p style={{ marginTop: "10px" }}>
        Show this QR to doctor to access your records
      </p>

      {/* Print */}
      <button onClick={handlePrint} style={styles.button}>
        Download / Print QR
      </button>

      {/* Go Dashboard */}
      <button
        onClick={() => navigate("/worker-home")}
        style={{ ...styles.button, background: "green" }}
      >
        Go to Dashboard
      </button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "120px",
  },
  button: {
    marginTop: "15px",
    padding: "10px 15px",
    background: "#5d8aa8",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default WorkerQR;