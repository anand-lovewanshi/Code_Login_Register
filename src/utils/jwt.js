const jwt = require("jsonwebtoken");
console.log("Access", process.env.ACCESS_SECRET);
console.log("Refresh", process.env.REFRESH_SECRET);
const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, process.env.ACCESS_SECRET, {
    expiresIn: "1m"
  });
};

const generateAccessToken = (userId) => {
  return jwt.sign({ userId }, process.env.REFRESH_SECRETREFRESH_SECRET, {
    expiresIn: "7d"
  });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken
};
