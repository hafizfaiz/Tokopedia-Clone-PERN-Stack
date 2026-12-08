import { Router } from "express";
import { pool } from "../config/db.js";

const router = Router();

router.get("/db", async (req, res) => {
    try {
    const result = await pool.query("SELECT NOW() AS server_time");

    res.json({
        status: "success",
        database: "connected",
        data: result.rows[0],
    });
    } catch (error) {
    res.status(500).json({
        status: "error",
            message: error.message,
    });
    }
});

export default router;