"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.isDbConnected = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
exports.isDbConnected = false;
const connectDB = async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/solutionhub';
    try {
        const conn = await mongoose_1.default.connect(uri, {
            serverSelectionTimeoutMS: 3000,
        });
        exports.isDbConnected = true;
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    }
    catch (error) {
        exports.isDbConnected = false;
        console.warn(`MongoDB Connection Notice: ${error.message}. SolutionHub AI running with flexible data store.`);
    }
};
exports.connectDB = connectDB;
