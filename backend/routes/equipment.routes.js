import express from "express";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();
const DATA_FILE = "./data/equipment.json";

const readData = () =>
  JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));

const writeData = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// GET all
router.get("/", (req, res) => {
  res.json(readData());
});

// ADD
router.post("/", (req, res) => {
  const data = readData();
  const newItem = { id: uuidv4(), ...req.body };
  data.push(newItem);
  writeData(data);
  res.status(201).json(newItem);
});

// UPDATE
router.put("/:id", (req, res) => {
  const data = readData();
  const index = data.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Not found" });
  }

  data[index] = { ...data[index], ...req.body };
  writeData(data);
  res.json(data[index]);
});

// DELETE
router.delete("/:id", (req, res) => {
  const data = readData().filter(e => e.id !== req.params.id);
  writeData(data);
  res.json({ message: "Deleted" });
});

export default router;
