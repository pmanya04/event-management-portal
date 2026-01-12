import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import { createClient } from "@libsql/client";

dotenv.config();

/* ================== APP ================== */
const app = express();
app.use(cors());
app.use(express.json());

/* ================== DB ================== */
const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN
});

/* ================== CONFIG ================== */
const config = JSON.parse(
  fs.readFileSync("./config.json", "utf-8")
);

/* ================== BOOTSTRAP ================== */
app.get("/api/bootstrap", async (req, res) => {
  try {
    const tables = [
      "admins",
      "events",
      "venues",
      "attendees",
      "tickets",
      "wishlist",
      "notifications"
    ];

    const data = {};
    for (const table of tables) {
      const result = await db.execute(`SELECT * FROM ${table}`);
      data[table] = result.rows;
    }

    res.json({
      ...config,
      data
    });
  } catch (err) {
    console.error("BOOTSTRAP ERROR:", err);
    res.status(500).json({ error: "bootstrap failed" });
  }
});

/* ================== CREATE ================== */
app.post("/api/:table", async (req, res) => {
  try {
    const { table } = req.params;
    const record = req.body;

    const keys = Object.keys(record);
    const values = Object.values(record);

    await db.execute({
      sql: `INSERT INTO ${table} (${keys.join(",")})
            VALUES (${keys.map(() => "?").join(",")})`,
      args: values
    });

    res.json({ success: true });
  } catch (err) {
    console.error("INSERT ERROR:", err);
    res.status(500).json({ error: "insert failed" });
  }
});

/* ================== UPDATE ================== */
app.put("/api/:table/:id", async (req, res) => {
  try {
    const { table, id } = req.params;
    const record = req.body;

    const updates = Object.keys(record)
      .map(k => `${k}=?`)
      .join(",");

    await db.execute({
      sql: `UPDATE ${table} SET ${updates} WHERE id=?`,
      args: [...Object.values(record), id]
    });

    res.json({ success: true });
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ error: "update failed" });
  }
});

/* ================== DELETE ================== */
app.delete("/api/:table/:id", async (req, res) => {
  try {
    const { table, id } = req.params;

    await db.execute({
      sql: `DELETE FROM ${table} WHERE id=?`,
      args: [id]
    });

    res.json({ success: true });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ error: "delete failed" });
  }
});

/* ================== START ================== */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Backend running on port", PORT);
});

