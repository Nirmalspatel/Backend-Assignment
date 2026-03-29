"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const validateMiddleware_1 = require("../middlewares/validateMiddleware");
const authValidation_1 = require("../validations/authValidation");
const router = express_1.default.Router();
router.post('/register', (0, validateMiddleware_1.validate)(authValidation_1.registerSchema), authController_1.registerUser);
router.post('/login', (0, validateMiddleware_1.validate)(authValidation_1.loginSchema), authController_1.loginUser);
exports.default = router;
