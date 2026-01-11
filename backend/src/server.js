require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 5000;
const pool = require("./config/db");

pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("DB ERROR", err);
  } else {
    console.log("DB CONNECTED");
  }
});




app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
  console.log("JWT SECRET:", process.env.JWT_SECRET);

});

