import footerLogo from "@/public/images/logo/footerLogo.png";
import FB from "@/public/images/home/facebook.png";
import YT from "@/public/images/home/youtube.png";
import LI from "@/public/images/home/linkedin.png";
import { Icons } from "@/components/Icon";
export const BIZID = 2;
export const COMPANY_NAME = "Harbour IT";
export const setting = {
  externalLinks: {
    googleMap:
      "https://maps.google.com/maps?q=PCV7%2BHX%20Dhaka&t=m&z=17&output=embed&iwloc=near",
    facebook: "",
    youtube: "",
    linkedin: "",
  },
};

export const FOOTER = {
  LOGO: footerLogo,
  DESC: "From graphic design to digital marketing, our diverse courses blend cutting-edge curriculum with hands-on learning. Unleash your creative potential and thrive in the digital age. Join us and chart your path to success in the dynamic world of IT.",
  ADDRESS: {
    BUILDING: "Yahya Tower (2nd Floor)",
    STREET: "335, M.M. Ali Road",
    AREA: "CDA Avenue, Lalkhan Bazar",
    CITY: "Chittagong-4000",
  },
  CELL: "+880 166 010 1704",
  EMAIL: "support@startsmart.study",
  SOCIAL_ICONS: [FB, YT, LI],
};

export const dashboardMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: <Icons.dashboard size={20} />,
  },
  {
    id: "courses",
    label: "Courses",
    icon: <Icons.camera size={20} />,
    href: "/dashboard/recorded-video",
  },
  {
    id: "class",
    label: "Join Class",
    icon: <Icons.plus size={20} />,
    href: "/dashboard/join-class",
  },
  {
    id: "homework",
    label: "Home Work Submit",
    icon: <Icons.check size={20} />,
    href: "/dashboard/homework",
  },
  {
    id: "exams",
    label: "Exams",
    icon: <Icons.book size={20} />,
    children: [
      {
        id: "manageexams",
        label: "Manage Exam",
        href: "/dashboard/exam",
        icon: <Icons.setting size={20} />,
      },
      {
        id: "certificate",
        label: "Download Certificate",
        href: "/dashboard/certificate",
        icon: <Icons.download size={20} />,
      },
    ],
  },
  {
    id: "supports",
    label: "Support",
    icon: <Icons.user size={20} />,
    children: [
      {
        id: "notice",
        label: "Notices",
        href: "/dashboard/notice",
        icon: <Icons.notice size={20} />,
      },
      {
        id: "faq",
        label: "Ask A Question",
        href: "/dashboard/faq",
        icon: <Icons.question size={20} />,
      },
      {
        id: "material",
        label: "View Study Material",
        href: "/dashboard/study-material",
        icon: <Icons.file size={20} />,
      },

      // {
      //   id: "supportpost",
      //   label: "Support Post",
      //   href: "/dashboard/marketplace-video",
      //   icon: <Icons.hash size={20} />,
      // },
    ],
  },
  {
    id: "blogs",
    label: "Blogs",
    icon: <Icons.eye size={20} />,
    children: [
      {
        id: "manageblog",
        label: "Manage Blog",
        icon: <Icons.menu size={20} />,
        href: "/dashboard/blog",
      },
    ],
  },
  {
    id: "livesupport",
    label: "Live support",
    icon: <Icons.radio size={20} />,
    href: "/dashboard/support",
  },
];

export const ExamType = {
  REGULAR: "Regular",
  REEXAM: "Reexam",
};

export const TAB_CONFIG = [
  {
    type: "Regular",
    label: "Regular Exams",
    emptyMessage: "No regular exams available at the moment.",
  },
  {
    type: "Reexam",
    label: "Re-Exams",
    emptyMessage: "No re-exams scheduled currently.",
  },
];

export const BLOG_CATEGORY_OPTIONS = [
  { value: "Admissions", label: "Admissions" },
  { value: "News", label: "News" },
  { value: "Event", label: "Event" },
  { value: "Discussion", label: "Discussion" },
  { value: "Tips", label: "Tips" },
  { value: "Digital Marketing", label: "Digital Marketing" },
  { value: "Spoken English", label: "Spoken English" },
  { value: "Skill Development", label: "Skill Development" },
];

export const SUPPORT_POST_STUDENT = "stu";
export const POST_STATUS = {
  SOLVED: "Solved",
  APPROVED: "Approved",
  PENDING: "Pending",
  MY_POST: "My Post",
};
export const ExamViewType = {
  START: "start",
  RESULT: "result",
};

export const CONTENT_TYPE = {
  VIDEO: "video",
  RESOURCE: "resource",
  QUIZ: "quiz",
};

export const QUIZ_TYPE = {
  REGULAR: "REGULAR",
  FINAL: "FINAL",
};

export const VIDEO_WATCH_PERCENT = 60;

export const OTP_PURPOSE = {
  FORGOT_PASSWORD: "FORGOT_PASSWORD",
  RESET_PASSWORD: "RESET_PASSWORD",
  VERIFY_PHONE: "VERIFY_PHONE",
  REGISTRATION: "REGISTRATION",
};
export const AUTH_STEP = {
  REQUEST_OTP: 1,
  VERIFY_OTP: 2,
  COMPLETE: 3,
};
export const OTP_EXPIRY_SECONDS = 5 * 60; // 5 minutes
