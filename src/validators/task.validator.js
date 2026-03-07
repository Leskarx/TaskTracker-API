import { z } from "zod"

 const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .trim(),
  description: z
    .string()
    .optional()
})

 const updateTaskSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.enum(["PENDING", "COMPLETED"]).optional()
})

export {
    createTaskSchema,
    updateTaskSchema

}