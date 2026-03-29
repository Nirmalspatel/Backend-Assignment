"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const productController_1 = require("../controllers/productController");
const authMiddleware_1 = require("../middlewares/authMiddleware");
const validateMiddleware_1 = require("../middlewares/validateMiddleware");
const productValidation_1 = require("../validations/productValidation");
const router = express_1.default.Router();
router.route('/')
    .get(authMiddleware_1.protect, productController_1.getProducts)
    .post(authMiddleware_1.protect, authMiddleware_1.admin, (0, validateMiddleware_1.validate)(productValidation_1.createProductSchema), productController_1.createProduct);
router.route('/:id')
    .get(authMiddleware_1.protect, productController_1.getProductById)
    .put(authMiddleware_1.protect, authMiddleware_1.admin, (0, validateMiddleware_1.validate)(productValidation_1.updateProductSchema), productController_1.updateProduct)
    .delete(authMiddleware_1.protect, authMiddleware_1.admin, productController_1.deleteProduct);
exports.default = router;
