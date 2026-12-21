
function demoGuard(req, res, next) {
    if (process.env.DEMO_ROLE !== "admin") {
        return res.status(403).json({
            message: "You are not allowed to delete items"
        });
    }

    next();
}

export { demoGuard };
