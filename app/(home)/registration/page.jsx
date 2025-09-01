
import RegistrationManage from "@/features/auth/components/AuthManager";
import { OTP_PURPOSE } from "@/utils/data/constant";
const page = () => {
  return (
    <div>
      <RegistrationManage purpose={OTP_PURPOSE.REGISTRATION} />
    </div>
  );
};

export default page;
