export const getBlockedIP = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/sms/fetch-block-ip`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return await response.json();
  } catch (error) {
    console.error("Error sending OTP:", error);
  }
};

export const getAllRequestedIP = async () => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/sms/fetch-requested-ip`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return await response.json();
  } catch (error) {
    console.error("Error sending OTP:", error.message);
  }
};

export const updateSMSLogStatus = async (ip) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/sms/update-log`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ip: ip }),
      }
    );

    return await response.json();
  } catch (error) {
    console.error("Error sending OTP:", error);
  }
};

export const saveBlockIP = async (ip) => {
  try {
    const currentTime = new Date();
    const year = currentTime.getFullYear();
    const month = currentTime.getMonth();
    const day = currentTime.getDate();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();
    const ztime = new Date(Date.UTC(year, month, day, hours, minutes, seconds));

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/sms/save-block-ip`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ xip: ip, ztime: new Date(ztime).toISOString() }),
      }
    );

    return await response.json();
  } catch (error) {
    console.error("Error sending OTP:", error);
  }
};

export const otpSend = async (recipientNo, code) => {
  try {
    const response = await fetch("/api/auth/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ recipientNo, code }),
    });
    return await response.json();
  } catch (error) {
    console.error("Error sending OTP:", error);
  }
};

// check mobile number
export const checkMobileNumber = async (otpInfo) => {
  try {
    const response = await fetch(`api/auth/forgot-password`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ otpInfo }),
    });
    const data = await response.json();

    // return await response.json();
    return data;
  } catch (error) {
    console.error("Failed to check mobile number", error);
  }
};

// Verify OTP
export const verifyOTP = async (generatedOtp, otp) => {
  const generateOtp = parseInt(generatedOtp);
  const code = parseInt(otp);
  if (generateOtp === code) {
    return "verified";
  } else {
    return "failed";
  }
};
