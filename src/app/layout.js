import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import BackgroundEffects from "@/components/BackgroundEffects";
import { ThemeProvider } from "@/context/ThemeContext";

const outfit = Outfit({
  variable: "--font-primary",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pritam Patidar | Full Stack Developer",
  description: "Portfolio of Pritam Patidar, a Full Stack Developer specializing in Node.js, React, and Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${inter.variable}`}>
        <ThemeProvider>
          <BackgroundEffects />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
