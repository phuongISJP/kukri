import type {Metadata} from "next";
import {Inter} from "next/font/google";
import {AuthProvider} from "@/contexts/AuthContext";
import {ReduxProvider} from "@/contexts/ReduxProvider";
import AuthSync from "@/components/auth/AuthSync";
import ClientOnly from "@/components/ClientOnly";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AccessTrade Istools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${inter.variable} font-sans antialiased`}
        suppressHydrationWarning={true}
      >
        <ReduxProvider>
          <AuthProvider>
            <ClientOnly>
              <AuthSync />
            </ClientOnly>
            {children}
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
