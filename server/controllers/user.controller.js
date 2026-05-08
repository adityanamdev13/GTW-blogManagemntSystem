import User from "../models/user.model.js";
import { generateHash, compareHash } from "../utils/passwordHashing.js";
import dotenv from "dotenv";
import JWT from "jsonwebtoken";

dotenv.config();

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existedUser = await User.findOne({ email });

        if (existedUser) {
            return res.status(409).send({
                success: false,
                message: "User already exists",
            });
        }
        const hashedPassword = await generateHash(password);
        const user = await User.create({
            name: name.trim(),
            email: email.trim(),
            password: hashedPassword,

        });


        const userResponse = {
            _id: user._id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        };

        res.status(201).send({
            success: true,
            message: "User registered successfully",
            data: userResponse,
        });
    } catch (error) {
        console.error("Create User Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
       
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).send({
                success: false,
                message: "Invalid credentials",
            });
        }

        const isPasswordValid = await compareHash(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).send({
                success: false,
                message: "Invalid credentials",
            });
        }

        const token = await JWT.sign(
            { _id: user._id},
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        const userResponse = {
            _id: user._id,
            name: user.name,
            email: user.email,
        };

        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        };

        res.status(200)
            .cookie("token", token, cookieOptions)
            .send({
                success: true,
                message: "Login successful",
                data: { user: userResponse, token },
            });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getProfile = async (req, res) => {
    try {
        let token = req.cookies?.token;

        if (!token) {
            return res.status(200).send({
                success: true,
                data: null,
            });
        }

        const decode = JWT.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decode._id);
        
        if (!user) {
            return res.status(200).send({
                success: true,
                data: null,
            });
        }
        
        res.status(200).send({
            success: true,
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        // If token is invalid/expired, still return 200 with null to keep console clean
        res.status(200).send({
            success: true,
            data: null,
        });
    }
};

export const logout = async (req, res) => {
    try {
        res.status(200)
            .cookie("token", "", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                expires: new Date(0),
            })
            .send({
                success: true,
                message: "Logged out successfully",
            });
    } catch (error) {
        console.error("Logout Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};
