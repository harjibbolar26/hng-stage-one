import express from "express";
import cors from "cors";
import stringRouter from "./routes/strings.routes";
import naturalLanguageRouter from "./routes/naturalLanguage.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/strings", naturalLanguageRouter);
app.use("/strings", stringRouter);

app.get("/", (req, res) => {
  res.json({
    message:
      "Welcome to my HNG 13 Stage 1 task - String analyzer API. Please use the /strings route to access the string analysis features.",
  });
});

export default app;
