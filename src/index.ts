import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./datasource";
import { usersRouter } from "./controllers/users.controller";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Hello world" });
});

app.use("/users", usersRouter);

AppDataSource.initialize()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
