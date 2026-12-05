import { Router } from "express";
import PageInfo from "../models/PageInfo.js";

const router = Router();

router.get("/:slug", async (req, res, next) => {
  try {
    const page = await PageInfo.findOne({ slug: req.params.slug }).lean();
    if (!page) return res.status(404).json({ error: "Page not found." });
    res.json(page);
  } catch (error) {
    next(error);
  }
});

export default router;
