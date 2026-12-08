# Ex06 BMI Calculator

## Date:8.12.2026

## AIM

To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

1. Create a new React app using create-react-app.
2. Install React Router using:

npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

1. Home route (/) – Intro or Navigation
2. BMI Calculator route (/bmi)
3. Result route (/result)

### STEP 3: Design the BMI Form Page

1. Create a form to accept Height (in cm or m) and Weight (in kg).
2. On form submit, navigate to the result page with entered values via URL query params or context/state.

## STEP 4: Handle Input Validation

1. Check if height and weight are valid numbers.
2. Optionally, show error messages for invalid inputs.

### STEP 5: Perform BMI Calculation

1. In the result component:
2. Extract height and weight from the route (URL or passed state).
3. Apply the BMI formula:

[image](https://private-user-images.githubusercontent.com/120453887/447526440-ec785506-c96b-489e-8783-fb1a5d36101a.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTY3NDMyMjYsIm5iZiI6MTc5Njc0MjkyNiwicGF0aCI6Ii8xMjA0NTM4ODcvNDQ3NTI2NDQwLWVjNzg1NTA2LWM5NmItNDg5ZS04NzgzLWZiMWE1ZDM2MTAxYS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjYxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI2MTIwOFQxNTE1MjZaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT0wOTMyOTI2ZmFiMzVjNTQ5MTlkYWUxMDQ2YWEzNzY0ZjZkZjA4M2RkNGYxNmJlYzI5ZTZmNjNiMWIwM2RiOTVjJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCZyZXNwb25zZS1jb250ZW50LXR5cGU9aW1hZ2UlMkZwbmcifQ.zd5FJLobrpB2yTnRVtz2RlVoL3RWUEQ2ginUYE0g4Ps)​

1. Convert height from cm to m if needed.

### STEP 6: Display Result

1. Show calculated BMI.
2. Show category based on BMI range:
3. Underweight, Normal, Overweight, Obese, etc.

### STEP 7: Navigation Options

1. Provide a button to go back to the BMI form to calculate again.

### STEP 8: Enhancements

1. Add styling using CSS or Tailwind.

## PROGRAM

```
app.jsx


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


main.jsx 


import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

## OUTPUT

![alt text](<Screenshot 2026-12-08 212046.png>)
![alt text](<Screenshot 2026-12-08 212052.png>)
![alt text](<Screenshot 2026-12-08 212119.png>)
![alt text](<Screenshot 2026-12-08 212125.png>)

## RESULT

The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.