"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductSchema = exports.createProductSchema = void 0;
const zod_1 = require("zod");
exports.createProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, 'Name is required'),
        description: zod_1.z.string().min(1, 'Description is required'),
        price: zod_1.z.number().positive('Price must be greater than 0'),
        stock: zod_1.z.number().int().nonnegative('Stock cannot be negative').optional(),
    }),
});
exports.updateProductSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1).optional(),
        description: zod_1.z.string().min(1).optional(),
        price: zod_1.z.number().positive().optional(),
        stock: zod_1.z.number().int().nonnegative().optional(),
    }),
});
