import dotenv from "dotenv";
import app from "./app";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

// PORT from env is a string, so we must convert it to a number
const PORT = Number(process.env.PORT) || 4040;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server is running and listening on port ${PORT}`);
});
