import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      return res.status(401).json({ message: "email is already exist" });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const newUSer = await User.create({
      email,
      password: hashPassword,
      role,
    });
    res.status(201).json({ message: "Registration successful! Please login." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res
        .status(401)
        .json({ message: "email or password is incorrect" });
    }
    const token = jwt.sign(
      { id: user._id, name: user.name, email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    const { password: _, ...userData } = user._doc;

    res
      .status(201)
      .json({ message: "Login successful", user: userData, token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "somthing went wrong" });
  }
};

const profile = async (req, res) => {
  res.json({
    message: "profile data",
    user: req.user,
  });
};

export { register, login, profile };
