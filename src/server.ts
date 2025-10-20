import dotenv from "dotenv";
import app from "./app";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}

const PORT = process.env.PORT;

app.listen(PORT || 4040, () => {
  console.log(`Server has started and running on PORT ${PORT || 4040}`);
});
