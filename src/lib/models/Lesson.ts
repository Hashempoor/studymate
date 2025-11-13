import { pool } from "../db";

export async function getLessons() {
  const [rows] = await pool.query("SELECT * FROM lessons");
  return rows;
}

export async function addLesson(
  name: string,
  category: "تخصصی" | "عمومی",
  color: string
) {
  await pool.query("INSERT INTO lessons (name, category, color) VALUES (?, ?, ?)", [
    name,
    category,
    color,
  ]);
}
