import { Hono } from "hono";
import * as z from "zod";
import { zValidator } from "@hono/zod-validator";
import db from "../db/index.js";

const userRoutes = new Hono();
const createUserSchema = z.object({
  username: z.string("กรอกชื่อมาแน่")
  .min(5,"ชื่อต้องมีความยาวอย่างน้อย5 ตัว")
  password: z.string("กรุณากรอกชื่อผู้ใช้")
})
type User = {
  id: number;
  username: string;
  password: string;
  firstname: string;
  lastname: string;
};

userRoutes.get("/:id", (c) => {
  const {id} = c.req.param(); // ดึง parameter จาก URL เช่น /users?id=1
  const sql = "SELECT * FROM users WHERE id = @id";
  const stmt = db.prepare<{ id: string }, User>(sql);
  const user = stmt.get({ id: id });
  return c.json({
    message: `User for ID: ${id}`,
    data: user,
  });
});

export default userRoutes;
