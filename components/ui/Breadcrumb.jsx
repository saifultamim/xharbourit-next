const { default: Link } = require("next/link");
const { Icons } = require("../Icon");

const Breadcrumb = ({ crumb = "", link = "/dashboard" }) => {
  return (
    <nav className="flex items-center space-x-1 text-sm text-gray-400 mb-8">
      <Link href={link} className="hover:text-blue-600 transition-all">
        Home
      </Link>
      <Icons.rightArrow className="w-4 h-4" />
      <span className="text-primary font-medium">{crumb}</span>
    </nav>
  );
};
export default Breadcrumb;
