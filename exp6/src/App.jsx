
import React, { useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";

const container = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #141e30, #243b55)",
  color: "white",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "Arial",
  padding: "20px",
  boxSizing: "border-box"
};

const card = {
  background: "white",
  color: "#243b55",
  padding: "35px",
  borderRadius: "18px",
  width: "350px",
  maxWidth: "90%",
  textAlign: "center",
  boxShadow: "0 8px 25px rgba(0,0,0,0.3)"
};

const button = {
  background: "#00b894",
  color: "white",
  padding: "12px 25px",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
  textDecoration: "none",
  display: "inline-block",
  margin: "8px"
};

// HOME PAGE

function Home() {
  return (
    <div style={container}>
      <div style={card}>
        <h1>BMI Calculator</h1>
        <p>Welcome to the Body Mass Index Calculator!</p>
        <p>Calculate your BMI by entering your height and weight.</p>

        <Link to="/bmi" style={button}>
          Get Started
        </Link>
      </div>
    </div>
  );
}

// BMI CALCULATOR PAGE

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function calculateBMI(e) {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0 ||
        !Number.isFinite(h) || !Number.isFinite(w)) {
      setError("Please enter valid height and weight.");
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);

    navigate("/result", {
      state: {
        bmi: bmi.toFixed(2)
      }
    });
  }

  return (
    <div style={container}>
      <div style={card}>
        <h1>BMI Calculator</h1>

        <form onSubmit={calculateBMI}>

          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter height in cm"
            value={height}
            onChange={e => setHeight(e.target.value)}
            style={inputStyle}
          />

          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter weight in kg"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            style={inputStyle}
          />

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          <button type="submit" style={button}>
            Calculate BMI
          </button>

        </form>

        <br />

        <Link to="/" style={{ color: "#243b55" }}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "90%",
  padding: "12px",
  margin: "12px 0 20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "15px"
};

// RESULT PAGE

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const bmi = location.state?.bmi;

  if (!bmi) {
    return (
      <div style={container}>
        <div style={card}>
          <h2>No BMI result found!</h2>
          <button
            style={button}
            onClick={() => navigate("/bmi")}
          >
            Go to Calculator
          </button>
        </div>
      </div>
    );
  }

  const value = Number(bmi);

  let category = "";

  if (value < 18.5) {
    category = "Underweight";
  } else if (value < 25) {
    category = "Normal Weight";
  } else if (value < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div style={container}>
      <div style={card}>
        <h1>BMI Result</h1>

        <h2 style={{ color: "#00b894", fontSize: "40px" }}>
          {bmi}
        </h2>

        <h2>{category}</h2>

        <p>Your Body Mass Index has been calculated successfully.</p>

        <button
          style={button}
          onClick={() => navigate("/bmi")}
        >
          Calculate Again
        </button>

        <br />

        <Link to="/" style={{ color: "#243b55" }}>
          Home
        </Link>
      </div>
    </div>
  );
}

// MAIN APP

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<BMI />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

export default App;
