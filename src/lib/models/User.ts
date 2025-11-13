// src/lib/models/User.ts
export interface User {
  id: string;
  name: string;
  focusGoalPerDay: number; // هدف روزانه‌ی مطالعه (ساعت)
  createdAt: string;
}
