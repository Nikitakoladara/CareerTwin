import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppLayout } from "@/components/layout/app-layout";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Provider from "./provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CareerTWIN - AI-Powered Career Development",
  description:
    "Your AI companion for career growth, skill development, and professional success",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
        <html
          lang="en"
          className="dark"
          style={{
            colorScheme: "dark",
            backgroundColor: "#000000",
            color: "#FFFFFF",
          }}
        >
          <head>
            <script
              dangerouslySetInnerHTML={{
                __html: `
            (function() {
              // Immediately apply dark theme to prevent flash
              const root = document.documentElement;
              const body = document.body;
              
              root.classList.add('dark');
              root.style.setProperty('background-color', '#000000', 'important');
              root.style.setProperty('color', '#FFFFFF', 'important');
              root.style.setProperty('color-scheme', 'dark', 'important');
              
              if (body) {
                body.style.setProperty('background-color', '#000000', 'important');
                body.style.setProperty('color', '#FFFFFF', 'important');
                body.classList.add('dark');
              }
              
              // Set CSS variables immediately
              root.style.setProperty('--background', '0 0% 0%');
              root.style.setProperty('--foreground', '0 0% 100%');
            })();
          `,
              }}
            />
            <style
              dangerouslySetInnerHTML={{
                __html: `
            :root {
              color-scheme: dark !important;
            }
            html, body, #__next, main {
              background-color: #000000 !important;
              color: #FFFFFF !important;
              min-height: 100vh;
            }
            .dark {
              color-scheme: dark !important;
            }
            * {
              box-sizing: border-box;
            }
          `,
              }}
            />
          </head>
          <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}
            style={{ background: "#000000", color: "#FFFFFF" }}
          >
           
      <Provider>
            <AppLayout>{children}</AppLayout>
      </Provider>
          </body>
        </html>
    </ClerkProvider>
  );
}
