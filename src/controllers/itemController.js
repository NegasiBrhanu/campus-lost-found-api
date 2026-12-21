
import {
    getAllItems,
    getItemById,
    addItem,
    getItemsByFilter,
    updateItem,
    deleteItem,
    claimItem
} from "../services/itemService.js";
// Validate and convert ID
function parseId(req, res) {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
        res.status(400).json({
            message: "Invalid item ID"
        });
        return null;
    }
    return id;
}
// GET all items
function getItems(req, res) {
    const { type, status } = req.query;

    if (type !== undefined && !["lost", "found"].includes(type)) {
        return res.status(400).json({
            message: "Type must be lost or found"
        });
    }

    if (status !== undefined && !["open", "claimed"].includes(status)) {
        return res.status(400).json({
            message: "Status must be open or claimed"
        });
    }
    const result = getItemsByFilter({ type, status });
    res.status(200).json(result);
}
// GET one item
function getItem(req, res) {
    const id = parseId(req, res);

    if (id === null) return;

    const item = getItemById(id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }
    res.status(200).json(item);
}
// POST new item
function createItem(req, res) {
    const newItem = addItem(req.body);

    res.status(201).json(newItem);
}

// PATCH update item
function editItem(req, res) {
    const id = parseId(req, res);

    if (id === null) return;

    const updatedItem = updateItem(id, req.body);

    if (!updatedItem) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    res.status(200).json(updatedItem);
}
// PATCH claim item
function claimFoundItem(req, res) {
    const id = parseId(req, res);

    if (id === null) return;

    const item = claimItem(id);

    if (item === undefined) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    if (item === null) {
        return res.status(409).json({
            message: "Item has already been claimed"
        });
    }

    res.status(200).json(item);
}
// DELETE item
function removeItem(req, res) {
    const id = parseId(req, res);

    if (id === null) return;

    const deletedItem = deleteItem(id);

    if (!deletedItem) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    res.status(204).send();
}
export {
    getItems,
    getItem,
    createItem,
    editItem,
    claimFoundItem,
    removeItem
};
