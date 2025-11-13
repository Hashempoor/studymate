import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function GET() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "studymate_db",
  });

  // امروز:
  const [todayHours] = await db.execute(
    "SELECT SUM(duration) AS hours FROM study_sessions WHERE DATE(created_at)=CURDATE()"
  );

  // کل ساعات:
  const [totalHours] = await db.execute(
    "SELECT SUM(duration) AS hours FROM study_sessions"
  );

  // تعداد جلسات:
  const [sessions] = await db.execute(
    "SELECT COUNT(*) AS count FROM study_sessions"
  );

  // تسک‌های امروز:
  const [taskStats] = await db.execute(
    `SELECT 
      SUM(status='completed') AS completed,
      SUM(status='in_progress') AS progress,
      SUM(status='not_started') AS pending
     FROM tasks
     WHERE DATE(created_at)=CURDATE()`
  );

  await db.end();

  return NextResponse.json({
    todayHours: todayHours[0].hours || 0,
    totalHours: totalHours[0].hours || 0,
    sessions: sessions[0].count || 0,
    tasks: {
      completed: taskStats[0].completed,
      progress: taskStats[0].progress,
      pending: taskStats[0].pending,
    },
  });
}
