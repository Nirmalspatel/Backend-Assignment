"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const User_1 = __importDefault(require("../models/User"));
const generateToken_1 = __importDefault(require("../utils/generateToken"));
// @desc    Register a new user
// @route   POST /api/v1/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { email, password, role } = req.body;
    try {
        const userExists = await User_1.default.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        // Default role is user unless admin is explicitly requested (and maybe add an admin secret in real apps)
        const user = await User_1.default.create({
            email,
            passwordHash: password,
            role: role && role === 'admin' ? 'admin' : 'user',
        });
        if (user) {
            res.status(201).json({
                _id: user.id,
                email: user.email,
                role: user.role,
                token: (0, generateToken_1.default)(user.id, user.role),
            });
        }
        else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.registerUser = registerUser;
// @desc    Auth user & get token
// @route   POST /api/v1/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User_1.default.findOne({ email }).select('+passwordHash');
        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user.id,
                email: user.email,
                role: user.role,
                token: (0, generateToken_1.default)(user.id, user.role),
            });
        }
        else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.loginUser = loginUser;
