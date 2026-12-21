
function validateItem(req, res, next) {
    const { name, description, location, type } = req.body ?? {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof description !== "string" ||
        !description.trim() ||
        typeof location !== "string" ||
        !location.trim() ||
        !["lost", "found"].includes(type)
    ) {
        return res.status(400).json({
            message: "Invalid item data. Name, description, location and valid type are required."
        });
    }

    const allowedFields = ["name", "description", "location", "type"];

    const hasUnknownFields = Object.keys(req.body).some(
        field => !allowedFields.includes(field)
    );

    if (hasUnknownFields) {
        return res.status(400).json({
            message: "Unknown fields are not allowed"
        });
    }

    next();
}

function validateItemUpdate(req, res, next) {
    const allowedFields = ["name", "description", "location", "type"];

    const fields = Object.keys(req.body ?? {});

    if (fields.length === 0) {
        return res.status(400).json({
            message: "At least one field is required"
        });
    }

    const hasInvalidField = fields.some(
        field => !allowedFields.includes(field)
    );

    if (hasInvalidField) {
        return res.status(400).json({
            message: "Invalid or unknown update field"
        });
    }

    for (const field of fields) {
        const value = req.body[field];

        if (typeof value !== "string" || !value.trim()) {
            return res.status(400).json({
                message: `${field} must be a non-empty string`
            });
        }

        if (field === "type" && !["lost", "found"].includes(value)) {
            return res.status(400).json({
                message: "Type must be lost or found"
            });
        }
    }

    next();
}

export { validateItem, validateItemUpdate };
