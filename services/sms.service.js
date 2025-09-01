export class SmsService {
  async sendSms(phoneNumber, message) {
    if (process.env.NODE_ENV === "development") return true;

    const token = process.env.SMS_API_TOKEN;
    const encodedRecipients = encodeURIComponent(phoneNumber);
    const encodedSmsText = encodeURIComponent(message);
    const encodedMaskName = encodeURIComponent("Harbour IT");

    try {
      const url = `https://muthosms.com/muthoapi/smsapi/sendsms?token=${token}&tono=${encodedRecipients}&smsbody=${encodedSmsText}&ismask=no&mask=${encodedMaskName}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to send SMS: ${response.statusText}`);
      }

      const data = await response.json();
      if (data.message !== "Success") {
        throw new Error("Failed to send OTP: API response indicates failure");
      }

      return true;
    } catch (error) {
      console.error("Error occurred while sending SMS", {
        message: error.message,
      });
      return false;
    }
  }
}
