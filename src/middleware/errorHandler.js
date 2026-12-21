
function errorHandler(err, req, res, next) {
    console.error(err);

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
}

export { errorHandler };
