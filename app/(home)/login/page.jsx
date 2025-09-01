import { getPageTitle } from "@/components/Metadata";
import Login from "@/features/web/login/components/Login";
export const generateMetadata = () => ({
  title: getPageTitle("login"),
});
export default function LoginPage() {
  return <Login />;
}
