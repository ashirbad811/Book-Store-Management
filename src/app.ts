import express from "express";
import morgan from "morgan";
import bookRoutes from "./routes/book.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use("/books", bookRoutes);
app.use(errorHandler);
app.get("/", (_, res) => {
  res.send("Book API running");
});

export default app;
