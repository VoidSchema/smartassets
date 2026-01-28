import { AppSidebar } from "@/components/app-sidebar";
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asset Dashboard",
  description: "Asset Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SidebarProvider>
          {/* Sidebar */}
          <AppSidebar />

          {/* Main Content */}
          <SidebarInset>
            {/* Header / Topbar */}
            <header className="flex h-14 items-center gap-2 bg-background px-4 border-b">
              <SidebarTrigger />
              <h1 className="text-lg font-semibold">Dashboard</h1>
            </header>

            {/* Page Content */}
            
              {children}
            
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  );
}
