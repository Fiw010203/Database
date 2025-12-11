
import { Hono } from 'hono'
import * as z from 'zod'
import {zValidator} from '@hono/zod-validator'

const userRoutes = new Hono()

const createUserSchema = z.object({
 ID: z.int("รหัสสินค้า ").min(5, "รหัสต้องยาว 5 ตัว"),
 name: z.string("ชื่อสินค้า").max(5, "ต้องมีความยาวไม่เกิน 5 ตัวอักษร"),
 Sellingprice: z.float64("ราคาขาย"),
 cost: z.float64("ต้นทุน"),
 Note: z.string("หมายเหตุ")
 
   
});

userRoutes.post('/',
    zValidator('json',createUserSchema)
    , async (c) => {
        const product = await c.req.json()
        return c.json({message: 'post product', data:product})
    }
)

export default userRoutes