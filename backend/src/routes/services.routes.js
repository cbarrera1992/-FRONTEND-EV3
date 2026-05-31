import express from "express"
import pool from "../config/db.js"

const router = express.Router()

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM services ORDER BY id ASC"
    )

    res.json(result.rows)
  } catch (error) {
    console.log(error)

    res.status(500).json({
      error: "Error obteniendo servicios",
    })
  }
})

export default router