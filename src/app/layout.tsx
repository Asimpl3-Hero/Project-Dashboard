import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Spybee Dashboard - Mis Proyectos",
  description: "Spybee Project Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
