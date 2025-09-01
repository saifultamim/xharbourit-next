import { SmsService } from "./sms.service";
import { StudentService } from "./student.service";
import { OTP_EXPIRY_SECONDS } from "@/utils/data/constant";
export const ErrorMessages = {
  PHONE_REQUIRED: "Phone number is required",
  OTP_SAVE_FAILED: "Failed to save OTP in database",
  SMS_SEND_FAILED: "Failed to send SMS",
  INVALID_PHONE: "Invalid phone number format",
};

export class AuthService {
  static OTP_EXPIRY_SECONDS = OTP_EXPIRY_SECONDS;
  smsService;
  studentService;

  constructor() {
    this.smsService = new SmsService();
    this.studentService = new StudentService();
  }

  generateOtp() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  async sendOtp(phoneNumber) {
    if (!phoneNumber) {
      return { success: false, error: ErrorMessages.PHONE_REQUIRED };
    }

    try {
      // const { isCompleteRegistration } =
      //   await this.studentService.checkRegistrationStatus(phoneNumber);

      // if (isCompleteRegistration) {
      //   return { success: false, error: "Account already registered" };
      // }

      const otp = this.generateOtp();
      const dbResult = await this.studentService.createOrUpdateStudent(
        phoneNumber,
        otp
      );

      if (!dbResult) {
        return { success: false, error: "Something went wrong" };
      }

      const smsResult = await this.smsService.sendSms(
        phoneNumber,
        `Harbour IT, Your OTP is: ${otp}`
      );

      if (!smsResult) {
        return { success: false, error: "Failed to send SMS" };
      }

      return { success: true };
    } catch (error) {
      console.error("Error occurred in sendOtp form service:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Something went wrong";
      console.error("SendOTP Error:", {
        phoneNumber,
        error: errorMessage,
        stack: error instanceof Error ? error.stack : undefined,
      });
      return { success: false, error: errorMessage };
    }
  }

  async verifyOtp(phoneNumber, otpCode) {
    try {
      const student = await this.studentService.getStudentByPhone(phoneNumber);
      if (!student) return { isValid: false };
      if (!student.xotptime) return { isValid: false };
      if (Date.now() > student.xotptime.getTime()) return { isValid: false };
      if (student.xotp !== otpCode) return { isValid: false };
      return { isValid: true };
    } catch (error) {
      console.error("Error occurred in verifyOtp form service:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Something went wrong";
      console.error("SendOTP Error:", {
        phoneNumber,
        error: errorMessage,
        stack: error instanceof Error ? error.stack : undefined,
      });
      return { isValid: false, error: errorMessage };
    }
  }
}
