import * as z from "zod";

const phoneNumberRegex = /^[0-9]+$/;

export const phoneNumberSchema = z.object({
  phoneNumber: z
    .string({ required_error: "Mobile number is required" })
    .min(1, "Mobile number is required")
    .regex(phoneNumberRegex, "Invalid number")
    .refine((val) => val.length === 11 || val.length === 13, {
      message: "Invalid number",
    }),
});

export const otpSchema = z.object({
  phoneNumber: z
    .string({ required_error: "Mobile number is required" })
    .min(1, "Mobile number is required"),
  otpCode: z.string().length(4, "OTP must be 4 digits"),
});

export const registrationSchema = z
  .object({
    bizid: z.number().optional(),
    xstuname: z.string().min(2, "Name must be at least 2 characters"),
    xmobile: z
      .string({ required_error: "Mobile number is required" })
      .min(1, "Mobile number is required")
      .regex(phoneNumberRegex, "Invalid number")
      .refine((val) => val.length === 11 || val.length === 13, {
        message: "Invalid number",
      }),
    xstuemail: z.string().email("Invalid email address"),
    xpassword: z.string().min(6, "Password must be at least 6 characters"),
    xcpassword: z.string(),
    xfname: z.string().optional(),
    xfmobile: z
      .string()
      .refine(
        (val) => val === "" || phoneNumberRegex.test(val),
        "Invalid number"
      ) // validate only if not empty
      .refine(
        (val) => val.length === 0 || val.length === 11 || val.length === 13,
        {
          message: "Invalid number",
        }
      )
      .optional(),
    xguardian: z.string().optional(),
    xgurdianmobile: z
      .string()
      .refine(
        (val) => val === "" || phoneNumberRegex.test(val),
        "Invalid number"
      )
      .refine(
        (val) => val.length === 0 || val.length === 11 || val.length === 13,
        {
          message: "Invalid number",
        }
      )
      .optional(),
    xaddress: z.string().optional(),
    xrefno: z.string().optional(),
    xnid: z.string().optional(),
    xdistrict: z.string().optional(),
    xcountry: z.string().optional(),
    xsex: z.string().optional(),
  })
  .refine((data) => data.xpassword === data.xcpassword, {
    message: "Passwords don't match",
    path: ["xcpassword"],
  });

// export type RegistrationFormData = z.infer<typeof registrationSchema>;

export const loginSchema = z.object({
  xmobile: z
    .string({ required_error: "Mobile number is required" })
    .min(1, "Mobile number is required")
    .regex(phoneNumberRegex, "Invalid number")
    .refine((val) => val.length === 11 || val.length === 13, {
      message: "Invalid number",
    }),
  xpassword: z
    .string({ required_error: "Password is required" })
    .min(1, "Password is required"),

 
});
// export type LoginFormData = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z
  .object({
    xpassword: z.string().min(6, "Password must be at least 6 characters"),
    xcpassword: z.string(),
    xmobile: z
      .string({ required_error: "Mobile number is required" })
      .min(1, "Mobile number is required")
      .regex(phoneNumberRegex, "Invalid number")
      .refine((val) => val.length === 11 || val.length === 13, {
        message: "Invalid number",
      }),
  })
  .refine((data) => data.xpassword === data.xcpassword, {
    message: "Passwords don't match",
    path: ["xcpassword"],
  });
// export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
