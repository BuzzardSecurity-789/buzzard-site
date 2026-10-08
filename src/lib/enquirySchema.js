import { z } from "zod";

export const enquirySchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  number: z.string().trim().min(1, "Phone number is required"),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().min(10, "Please tell us a little more (10+ characters)"),
});
