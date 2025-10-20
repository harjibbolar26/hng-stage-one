"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const strings_routes_1 = __importDefault(require("./routes/strings.routes"));
const naturalLanguage_route_1 = __importDefault(require("./routes/naturalLanguage.route"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/strings", naturalLanguage_route_1.default);
app.use("/strings", strings_routes_1.default);
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to my HNG 13 Stage 1 task - String analyzer API. Please use the /strings route to access the string analysis features.",
    });
});
exports.default = app;
