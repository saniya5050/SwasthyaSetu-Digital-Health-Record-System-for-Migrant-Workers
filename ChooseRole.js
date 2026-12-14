import React from "react";
import { useNavigate } from "react-router-dom";
import responsive from "./responsive";  
const ChooseRole = () => {
  const navigate = useNavigate();

  return (
  <>
    <style>{responsive}</style>
    <div style={styles.page}>
      <div className="reg-card" style={styles.card}>
        <h2 style={styles.title}>Choose Your Role</h2>

        <button
          style={styles.button}
          onClick={() => navigate("/doctor-register")}
        >
           Doctor
        </button>

        <button
          style={styles.button}
          onClick={() => navigate("/worker-register")}
        >
          Migrant Worker
        </button>

        

        <button
          style={styles.button}
          onClick={() => navigate("/govt-register")}
        >
           Government
        </button>
      </div>
    </div>
     </>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef4f8",
    
  },
  card: {
    background: "white",
    width: "350px",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 0 15px #5d8aa8",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    color: "#5d8aa8",
  },
  button: {
    width: "100%",
    padding: "12px",
    margin: "8px 0",
    background: "#5d8aa8",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    cursor: "pointer",
  },
};

export default ChooseRole;
 