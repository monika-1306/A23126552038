const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwYWxpdmVsYXNhaW1vbmlrYS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMTk4NDU3LCJpYXQiOjE3ODIxOTc1NTcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0NjY4OGJlNC0yOThhLTQ4NTEtYjk1Zi0xYzRlMjg0YzJmNmEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwYWxpdmVsYSBzYWkgbW9uaWthIiwic3ViIjoiODVmMDUzYWYtZGI2Mi00ZjRiLWFiY2EtYTEzYTAyYTY0NGU2In0sImVtYWlsIjoicGFsaXZlbGFzYWltb25pa2EuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJwYWxpdmVsYSBzYWkgbW9uaWthIiwicm9sbE5vIjoiYTIzMTI2NTUyMDM4IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiODVmMDUzYWYtZGI2Mi00ZjRiLWFiY2EtYTEzYTAyYTY0NGU2IiwiY2xpZW50U2VjcmV0IjoiRmJNRWRqZlpjQldEQ01oRiJ9.3fOyeQHi-WEo0qV5nv3DYnqMI0nIAV3ar4cSc_bzT1o";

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