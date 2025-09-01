// import { getBlockedIP, checkMobileNumber } from "./otp";

import { checkMobileNumber, getBlockedIP } from "./otp";

// import { checkMobileNumber, getBlockedIP } from "./otp";

export function isFourDigitOTP(otp) {
  return /^\d{4}$/.test(otp);
}

export async function isIPBlocked() {
  try {
    const blockedIp = await getBlockedIP();
    return blockedIp.data ? true : false;
  } catch (error) {
    console.error("Error fetching blocked IPs:", error);
    return false;
  }
}

export async function isDuplicateMobile(formData) {
  console.error("duplicatge mobile number ,", formData);
  try {
    const response = await checkMobileNumber(formData);
    return response;
  } catch (error) {
    console.error("Error checking registration duplication", error);
    return false;
  }
}
