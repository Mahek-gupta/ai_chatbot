import { Router } from "express";
import Application from "../models/Application.js";
import Inquiry from "../models/Inquiry.js";

const router = Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requiredText(value, field, maxLength) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
    const error = new Error(`${field} is required and must be no longer than ${maxLength} characters.`);
    error.status = 400;
    throw error;
  }
  return value.trim();
}

function validEmail(value) {
  const email = requiredText(value, "Email", 254);
  if (!emailPattern.test(email)) {
    const error = new Error("Please provide a valid email address.");
    error.status = 400;
    throw error;
  }
  return email.toLowerCase();
}

router.post("/applications", async (req, res, next) => {
  try {
    const application = await Application.create({
      name: requiredText(req.body.name, "Name", 100),
      email: validEmail(req.body.email),
      role: requiredText(req.body.role, "Role", 120),
      message: typeof req.body.message === "string" ? req.body.message.trim().slice(0, 2000) : "",
    });
    res.status(201).json({ message: "Thanks for applying. Your application is with our team.", id: application.id });
  } catch (error) {
    next(error);
  }
});

router.post("/inquiries", async (req, res, next) => {
  try {
    const inquiry = await Inquiry.create({
      name: requiredText(req.body.name, "Name", 100),
      email: validEmail(req.body.email),
      subject: requiredText(req.body.subject, "Subject", 160),
      message: requiredText(req.body.message, "Message", 3000),
    });
    res.status(201).json({ message: "Thanks for reaching out. Our team will be in touch soon.", id: inquiry.id });
  } catch (error) {
    next(error);
  }
});

export default router;
