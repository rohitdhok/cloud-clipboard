import express from "express";
import { createClipboard, getClipboard } from "../controllers/clipboard.controllers.js";

const router = express.Router()

router.post("/clipboard", createClipboard)
router.get("/clipboard/:code", getClipboard)

export {router as clipboardRoutes}