import { Router } from "express";
import { GoogleGenAI } from "@google/genai";
import PageInfo from "../models/PageInfo.js";

const router = Router();
const validRoutes = ["/menu", "/payment", "/career", "/contact"];
const intentPatterns = [
  { route: "/menu", pattern: /\b(menu|dish|food|eat|price|drink|order)\b/i },
  { route: "/payment", pattern: /\b(pay|payment|upi|card|refund|emi|fee|banking)\b/i },
  { route: "/career", pattern: /\b(job|career|role|hiring|work|apply|application|opening)\b/i },
  { route: "/contact", pattern: /\b(contact|support|email|phone|address|inquiry|call)\b/i },
];

function detectRoute(message) {
  return intentPatterns.find(({ pattern }) => pattern.test(message))?.route ?? null;
}

router.post("/", async (req, res, next) => {
  try {
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message || message.length > 2000) {
      return res.status(400).json({ error: "Please enter a message of 1–2000 characters." });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "AI chat is not configured. Add GEMINI_API_KEY to the server environment." });
    }

    const pages = await PageInfo.find({}).select("slug title subtitle sections items").lean();
    const pageContext = pages.map((page) => ({
      slug: page.slug,
      title: page.title,
      subtitle: page.subtitle,
      sections: page.sections,
      items: page.items,
    }));
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: JSON.stringify({ question: message, siteInformation: pageContext }),
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: {
          type: "object",
          properties: {
            reply: { type: "string" },
            route: { type: ["string", "null"], enum: [...validRoutes, null] },
          },
          required: ["reply", "route"],
        },
        systemInstruction:
          "You are Meridian's friendly website assistant. Answer clearly using only the supplied site information. If the question is about one of the site's menu, payment, career, or contact pages, set route to exactly /menu, /payment, /career, or /contact respectively. Otherwise set route to null. Return only the required JSON.",
      },
    });

    let answer;
    try {
      answer = JSON.parse(result.text);
    } catch {
      const error = new Error("The AI assistant returned an unreadable response. Please try again.");
      error.status = 502;
      throw error;
    }
    if (typeof answer.reply !== "string" || !answer.reply.trim()) {
      const error = new Error("The AI assistant returned an incomplete response. Please try again.");
      error.status = 502;
      throw error;
    }

    res.json({
      reply: answer.reply.trim(),
      route: validRoutes.includes(answer.route) ? answer.route : detectRoute(message),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
