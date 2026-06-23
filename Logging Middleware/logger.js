const axios = require("axios");

const TOKEN = process.env.TOKEN || "YOUR_TOKEN";

async function Log(stack, level, pkg, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data;

  } catch (error) {
    console.error(
      "Logging Error:",
      error.response?.data || error.message
    );
  }
}

module.exports = Log;