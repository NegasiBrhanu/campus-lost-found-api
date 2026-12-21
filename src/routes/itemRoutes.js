
import express from "express";

import {
    getItems,
    getItem,
    createItem,
    editItem,
    claimFoundItem,
    removeItem
} from "../controllers/itemController.js";

import {
    validateItem,
    validateItemUpdate
} from "../middleware/validateItem.js";

import { demoGuard } from "../middleware/demoGuard.js";

const router = express.Router();

// GET all items
router.get("/", getItems);

// GET one item
router.get("/:id", getItem);

// POST new item
router.post("/", validateItem, createItem);

// PATCH update item
router.patch("/:id", validateItemUpdate, editItem);

// PATCH claim item
router.patch("/:id/claim", claimFoundItem);

// DELETE item
router.delete("/:id", demoGuard, removeItem);

export default router;
