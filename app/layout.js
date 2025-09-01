import localFont from "next/font/local";
import "./globals.css";
import ToastProvider from "@/components/ui/Toast.jsx";
import ClientSessionProvider from "@/components/providers/ClientSessionProvider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "harbour IT",
  description: "harourIT Academy For Next Generation",
  robots: "index, follow",
  charset: "utf-8",
  openGraph: {
    type: "website",
    title: "harbour IT",
    url: "https://harbourit.com",
    description: "harbour For Next Generation",
    ttl: 604800,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <ClientSessionProvider>
          <ToastProvider position="top-right" maxToasts={5}>
            {/* <Navbar /> */}
            {children}
            {/* <Footer /> */}
          </ToastProvider>
        </ClientSessionProvider>
      </body>
    </html>
  );
}
