import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChatPro — AI Workspace",
  description: "Tu espacio de inteligencia artificial, proyectos y automatización."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
