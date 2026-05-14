import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Optimus Prime > Megatron",
  description: "A peer-reviewed celebration of Optimus Prime",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav
          style={{
            background: "rgba(0,0,0,0.6)",
            padding: "1rem 2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "3px solid #c8102e",
          }}
        >
          <span
            style={{
              fontWeight: "bold",
              fontSize: "1.2rem",
              color: "#c8102e",
              letterSpacing: "2px",
            }}
          >
            ⚡ AUTOBOT TRUTHS ⚡
          </span>
          <div>
            <Link
              href="/"
              style={{
                color: "#f4f4f7",
                textDecoration: "none",
                marginLeft: "1.5rem",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
              }}
            >
              Home
            </Link>
            <Link
              href="/api-tester"
              style={{
                color: "#f4f4f7",
                textDecoration: "none",
                marginLeft: "1.5rem",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
              }}
            >
              API Tester
            </Link>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
