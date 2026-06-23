const axios = require("axios");

const LOG_API =
  "http://4.224.186.213/evaluation-service/logs";

const VALID_STACKS = [
  "backend"
];

const VALID_LEVELS = [
  "debug",
  "info",
  "warn",
  "error",
  "fatal"
];

const VALID_PACKAGES = [
  "cache",
  "controller",
  "cron_job",
  "db",
  "domain",
  "handler",
  "repository",
  "route",
  "service",
  "auth",
  "config",
  "middleware",
  "utils"
];

const Log = async (
  level,
  packageName,
  message
) => {

  try {

    if (
      !VALID_LEVELS.includes(level)
    ) {
      throw new Error(
        "Invalid Log Level"
      );
    }

    if (
      !VALID_PACKAGES.includes(
        packageName
      )
    ) {
      throw new Error(
        "Invalid Package Name"
      );
    }

    const payload = {
      stack: "backend",
      level,
      package: packageName,
      message
    };

    const response = await axios.post(
  LOG_API,
  payload,
  {
    headers: {
      Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJqZXR0aWxha3NobWlwcmFzYW5uYS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMTk5ODQ5LCJpYXQiOjE3ODIxOTg5NDksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0ZWZkMWQzYS0xYjZiLTRjZTQtYjAyNi1hNzI0MTU3ZGM3OWEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJqZXR0aSBsYWtzaG1pIHByYXNhbm5hIiwic3ViIjoiNTI0YWI4Y2MtMjYwZC00Y2IzLTk0YWEtZDNkNjUzNjUzN2ExIn0sImVtYWlsIjoiamV0dGlsYWtzaG1pcHJhc2FubmEuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJqZXR0aSBsYWtzaG1pIHByYXNhbm5hIiwicm9sbE5vIjoiYTIzMTI2NTUyMTUwIiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiNTI0YWI4Y2MtMjYwZC00Y2IzLTk0YWEtZDNkNjUzNjUzN2ExIiwiY2xpZW50U2VjcmV0IjoianlCYkdEWEpTSlZBZ3pWZiJ9.3uCtpvXQTr2q6o3l2bC7wstUXAlQDnhfGBti6Wwse1M",
      "Content-Type": "application/json"
    }
  }
);

    return response.data;

  } catch (error) {

    console.log(
      "Log Error:",
      error.message
    );
  }
};

module.exports = Log;