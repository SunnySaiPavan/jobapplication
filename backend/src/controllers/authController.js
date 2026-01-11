const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    await pool.query(
      "INSERT INTO users(name,email,password,role) VALUES($1,$2,$3,$4)",
      [name, email, hashed, role]
    );
    res.json({ message: "Registered" });
  } catch {
    res.status(400).json({ message: "Email exists" });
  }
};




exports.login = async (req, res) => {
  console.log("LOGIN HIT", req.body);  
  const { email, password } = req.body;
  const user = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  if (!user.rows.length) return res.status(400).json({ message: "Invalid" });

  const valid = await bcrypt.compare(password, user.rows[0].password);
  if (!valid) return res.status(400).json({ message: "Invalid" });

  const token = jwt.sign(
    { user_id: user.rows[0].user_id, role: user.rows[0].role },
    process.env.JWT_SECRET
  );

  res.json({ token, user: user.rows[0] });
};
