import { Router } from "express";

const cafeRoutes = Router();

cafeRoutes.get("/", (req, res) => {
  console.log("Fetching cafes...");
  res.send("List of cafes");
});

export default cafeRoutes;
