import type { Metadata } from "next";
import { Geist, Angkor } from "next/font/google";
import "./globals.css";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProvider } from "@/context/ThemeContext";
import { WeatherProvider } from "@/context/WeatherContext";
import StyledComponentsRegistry from "@/lib/StyledComponentsRegistry";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const angkor = Angkor({ weight: "400", variable: "--font-angkor", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hawa Somachar",
  description: "Animated weather with forecasts, maps & air quality",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${angkor.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased font-[var(--font-geist-sans)]">
        <NextThemesProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <StyledComponentsRegistry>
            <ThemeProvider>
              <WeatherProvider>
                {children}
              </WeatherProvider>
            </ThemeProvider>
          </StyledComponentsRegistry>
        </NextThemesProvider>
      </body>
    </html>
  );
}
