import { z } from "zod";

const issueSchema = z.object({
    title: z.string().min(1,'Title is required.').max(255,'title must not exceed from 255 characters'),
    description: z.string().min(1,'description is required.')
});

export default issueSchema