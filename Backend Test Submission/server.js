const express = require("express");
const axios = require("axios");
const cors = require("cors");
const Log = require("../Logging Middleware/logger");

const app = express();

app.use(express.json());
app.use(cors());

const TOKEN = process.env.TOKEN || "YOUR_TOKEN";

const headers = {
  Authorization: `Bearer ${TOKEN}`
};

// Knapsack Algorithm
function knapsack(vehicles, maxHours) {
  const n = vehicles.length;

  const dp = Array(n + 1)
    .fill()
    .map(() => Array(maxHours + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const duration = vehicles[i - 1].Duration;
    const impact = vehicles[i - 1].Impact;

    for (let w = 0; w <= maxHours; w++) {
      if (duration <= w) {
        dp[i][w] = Math.max(
          impact + dp[i - 1][w - duration],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  let w = maxHours;
  const selectedVehicles = [];

  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selectedVehicles.push(vehicles[i - 1]);
      w -= vehicles[i - 1].Duration;
    }
  }

  return {
    maxImpact: dp[n][maxHours],
    selectedVehicles
  };
}

// Home Route
app.get("/", async (req, res) => {
  await Log(
    "backend",
    "info",
    "route",
    "Home route accessed"
  );

  res.json({
    message: "Vehicle Scheduler API Running"
  });
});

// Get Depots
app.get("/depots", async (req, res) => {
  try {
    await Log(
      "backend",
      "info",
      "route",
      "Fetching depots"
    );

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/depots",
      { headers }
    );

    res.json(response.data);

  } catch (error) {

    await Log(
      "backend",
      "error",
      "service",
      error.message
    );

    res.status(500).json({
      error: error.message
    });
  }
});

// Get Vehicles
app.get("/vehicles", async (req, res) => {
  try {
    await Log(
      "backend",
      "info",
      "route",
      "Fetching vehicles"
    );

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/vehicles",
      { headers }
    );

    res.json(response.data);

  } catch (error) {

    await Log(
      "backend",
      "error",
      "service",
      error.message
    );

    res.status(500).json({
      error: error.message
    });
  }
});

// Generate Schedule
app.get("/schedule/:depotId", async (req, res) => {
  try {
    const depotId = parseInt(req.params.depotId);

    await Log(
      "backend",
      "info",
      "route",
      `Generating schedule for depot ${depotId}`
    );

    const depotsResponse = await axios.get(
      "http://4.224.186.213/evaluation-service/depots",
      { headers }
    );

    const vehiclesResponse = await axios.get(
      "http://4.224.186.213/evaluation-service/vehicles",
      { headers }
    );

    const depot = depotsResponse.data.depots.find(
      d => d.ID === depotId
    );

    if (!depot) {

      await Log(
        "backend",
        "error",
        "service",
        "Depot not found"
      );

      return res.status(404).json({
        message: "Depot not found"
      });
    }

    const result = knapsack(
      vehiclesResponse.data.vehicles,
      depot.MechanicHours
    );

    await Log(
      "backend",
      "info",
      "service",
      `Schedule generated for depot ${depotId}`
    );

    res.json({
      depotId,
      mechanicHours: depot.MechanicHours,
      maxImpact: result.maxImpact,
      selectedVehicles: result.selectedVehicles
    });

  } catch (error) {

    await Log(
      "backend",
      "error",
      "service",
      error.message
    );

    res.status(500).json({
      error: error.message
    });
  }
});

// Server Start
app.listen(3000, async () => {

  await Log(
    "backend",
    "info",
    "service",
    "Server started"
  );

  console.log("Server running on port 3000");
});
