import { Router } from "express";
import { AppDataSource } from "../datasource";
import { User } from "../entities/User";

export const usersRouter = Router();

usersRouter.post("/", async (req, res) => {
  try {
    const userRepository = AppDataSource.getRepository(User);
    const user = userRepository.create({
      email: req.body.email,
      name: req.body.name,
    });
    const savedUser = await userRepository.save(user);
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ error: "Could not create user" });
  }
});
