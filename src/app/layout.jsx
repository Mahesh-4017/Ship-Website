import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SectionScrollLock from "@/components/SectionScrollLock";

export const metadata = {
  title: "OceanNav — Maritime Intelligence Platform",
  description: "Real-time ship tracking, cargo intelligence, ocean navigation systems, and maritime operations visualized through cinematic scroll interaction.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <SectionScrollLock />
        <ScrollProgressBar />
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
