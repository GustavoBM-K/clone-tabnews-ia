import { Creepster, Nunito } from "next/font/google";
import "./globals.css";

const creepster = Creepster({ weight: "400", subsets: ["latin"], variable: "--font-creepster" });
const nunito = Nunito({ weight: ["600", "800"], subsets: ["latin"], variable: "--font-nunito" });

export const metadata = {
  title: "Qual é a Letra?",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${creepster.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
