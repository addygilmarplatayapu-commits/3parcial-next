import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: "20px", borderBottom: "1px solid gray" }}>
          <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/About">About</Link></li>
            <li><Link href="/Dashboard">Dashboard</Link></li>
          </ul>
        </nav>

        <div style={{ padding: "20px" }}>
          {children}
        </div>
      </body>
    </html>
  );
}
