import { z } from "zod";

const issueSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(255, "title must not exceed from 255 characters"),
  description: z.string().min(1, "description is required."),
});

const patchIssueSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required.")
    .max(255, "title must not exceed from 255 characters")
    .optional(),
  description: z
    .string()
    .min(1, "description is required.")
    .max(65535, "it must not exceed from 65535 characters")
    .optional(),
  assignedToUserId: z
    .string()
    .min(1, "Assigned ID is required")
    .max(255)
    .optional()
    .nullable(),
});
export { patchIssueSchema };

export default issueSchema;
