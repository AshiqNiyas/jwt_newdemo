import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import userModel from "../models/userModel.js";
import dotenv from "dotenv";
dotenv.config();
export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const userwithusername = await userModel.findOne({ username });
    if (userwithusername) {
      return res.json({ error: "Username already taken" });
    }
    const userwithemail = await userModel.findOne({ email });
    if (userwithemail) {
      return res.json({ error: "This email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.json({ message: "User registered successfully", user });
  } catch (error) {
    res.json(error.message);
  }
};

export const getUsers = async (req, res) => {
  const users = await userModel.find({});
  res.json(users);
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ error: "User is not registered" });
    }

    const isValid = bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        userId: user._id,
      },
      process.env.JWT_SECRET,
    );

    res.json({ message: "Login successful", token });
  } catch (error) {
    console.log(error);
  }

  // const existingUser = users.find((x) => {
  //   return x.email === email;
  // });

  // if (!existingUser) {
  //   return res.json({ message: "User with this email is not registered" });
  // }

  // const isValid = await bcrypt.compare(password, existingUser.password);

  // if (!isValid) {
  //   return res.json({ error: "Invalid credentials" });
  // }

  // const token = jwt.sign({ userId: existingUser.id }, "secret", {
  //   expiresIn: "1h",
  // });

  // res.json({ message: "Login successful", token });
};

export const getProfile = async () => {};
