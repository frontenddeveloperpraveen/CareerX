import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { dark } from "@clerk/themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Career Coach",
  description: "Your AI Patner to get you placed",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/logo.png" sizes="any" />
        </head>
        <body className={`${inter.className}`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />

            <footer className="bg-muted/50 py-12 border-t">
              <div className="container mx-auto px-4 text-center">
                <p className="text-sm font-semibold text-muted-foreground mb-4">
                  Designed & Developed By
                </p>

                <div className="flex flex-wrap justify-center gap-6 text-sm">
                  <span className="font-medium">
                    Thanu sree GK{" "}
                    <span className="text-muted-foreground">– 222305946</span>
                  </span>
                  <span className="font-medium">
                    Pooja P{" "}
                    <span className="text-muted-foreground">– 222305923</span>
                  </span>
                  <span className="font-medium">
                    Neha C{" "}
                    <span className="text-muted-foreground">– 222305952</span>
                  </span>
                </div>

                <p className="mt-6 text-xs text-muted-foreground">
                  © {new Date().getFullYear()} All Rights Reserved
                </p>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
