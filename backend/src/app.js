const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/favourites", require("./routes/favouriteRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.get("/test", (req, res) => {
  res.send("API WORKING");
});


module.exports = app;
