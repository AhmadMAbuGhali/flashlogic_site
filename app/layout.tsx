import type { Metadata, Viewport } from "next";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

// إعدادات الـ Viewport لضمان تجربة ممتازة على الموبايل
export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "FlashLogic LTD | Bespoke Software Engineering & Technical Consultancy",
  description: "FlashLogic LTD is a premier Scotland-based software consultancy specializing in enterprise solutions, financial systems, and cloud infrastructure engineering.",
  metadataBase: new URL("https://flashlogic.co.uk"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", href: "/favicon.ico?v=2" }, 
    ],
    apple: [
      { url: "/favicon.ico?v=2", href: "/favicon.ico?v=2" },
    ],
  },
  openGraph: {
    title: "FlashLogic LTD | Glasgow Software Engineering",
    description: "Engineering excellence for global enterprises. Scalable cloud solutions and bespoke software development.",
    url: "https://flashlogic.co.uk",
    siteName: "FlashLogic",
    locale: "en_GB",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased bg-[#fcfcfd] selection:bg-blue-100 selection:text-blue-700">
        
        {/* هالة ضوئية خفيفة في الخلفية تظهر في كل الموقع لإعطاء لمسة فنية */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/50 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-50/50 blur-[120px] rounded-full"></div>
        </div>

        <Navbar /> 
        
        <main className="flex-grow relative">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}