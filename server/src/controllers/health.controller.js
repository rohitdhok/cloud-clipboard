export function checkHealth(req, res) {
    try {
        return res.json({
            "success": true,
            "message": "Cloud Clipboard API active.",
            "timestamp": new Date().toISOString(),
            "uptime": process.uptime()
        })

    } catch(e) {
        console.error(e);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}