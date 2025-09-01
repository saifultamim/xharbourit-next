import AuthManager from "@/features/auth/components/AuthManager";
import { OTP_PURPOSE } from "@/utils/data/constant";

const ForgotPasswordPage = () => {
  return <AuthManager purpose={OTP_PURPOSE.FORGOT_PASSWORD} />;
};

export default ForgotPasswordPage;
