"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./config/db");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const challengeRoutes_1 = __importDefault(require("./routes/challengeRoutes"));
const projectRoutes_1 = __importDefault(require("./routes/projectRoutes"));
const reportRoutes_1 = __importDefault(require("./routes/reportRoutes"));
const aiRoutes_1 = __importDefault(require("./routes/aiRoutes"));
const dashboardRoutes_1 = __importDefault(require("./routes/dashboardRoutes"));
const universityRoutes_1 = __importDefault(require("./routes/universityRoutes"));
const workflowRoutes_1 = __importDefault(require("./routes/workflowRoutes"));
const notificationRoutes_1 = __importDefault(require("./routes/notificationRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Connect DB (with graceful fallback)
(0, db_1.connectDB)();
// API Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/users', authRoutes_1.default);
app.use('/api/challenges', challengeRoutes_1.default);
app.use('/api/projects', projectRoutes_1.default);
app.use('/api/reports', reportRoutes_1.default);
app.use('/api/ai', aiRoutes_1.default);
app.use('/api/dashboard', dashboardRoutes_1.default);
app.use('/api/universities', universityRoutes_1.default);
app.use('/api/workflows', workflowRoutes_1.default);
app.use('/api/notifications', notificationRoutes_1.default);
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'SOLUTIONHUB AI Ecosystem Backend Engine is operational!',
        timestamp: new Date().toISOString()
    });
});
app.listen(port, () => {
    console.log(`SOLUTIONHUB AI Ecosystem Backend Server running on port ${port}`);
});
