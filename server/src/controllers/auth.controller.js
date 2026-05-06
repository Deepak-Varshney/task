import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (req, res) => {
   try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
         return res.status(400).json({
            success: false,
            message: "All fields are required"
         });
      }

      const existingUser = await User.findOne({ email });

      if (existingUser) {
         return res.status(400).json({
            success: false,
            message: "User already exists"
         });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
         name,
         email,
         password: hashedPassword,
         role
      });

      const token = generateToken({
         id: user._id,
         role: user.role,
         team: user.team
      });

      res.status(201).json({
         success: true,
         message: "User registered successfully",
         token,
         user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
         }
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};

export const loginUser = async (req, res) => {
   try {
      const { email, password } = req.body;

      if (!email || !password) {
         return res.status(400).json({
            success: false,
            message: "Email and password required"
         });
      }

      const user = await User.findOne({ email });

      if (!user) {
         return res.status(401).json({
            success: false,
            message: "Invalid credentials"
         });
      }

      const isPasswordMatched = await bcrypt.compare(
         password,
         user.password
      );

      if (!isPasswordMatched) {
         return res.status(401).json({
            success: false,
            message: "Invalid credentials"
         });
      }

      const token = generateToken({
         id: user._id,
         role: user.role,
         team: user.team
      });

      res.status(200).json({
         success: true,
         message: "Login successful",
         token,
         user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            team: user.team
         }
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};

export const getMe = async (req, res) => {
   try {
      res.status(200).json({
         success: 'true',
         user: req.user
      })
   } catch (error) {
      res.status(500).json({
         success: 'false',
         message: error.message
      })
   }
}