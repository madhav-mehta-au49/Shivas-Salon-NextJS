import type { Metadata } from "next";
import "./globals.css";
import "./responsive.css";
export const metadata: Metadata = {
  title: "The Shivas Salon | Ladies' Hair & Beauty Studio, Bhavnagar",
  description:
    "Discover a considered approach to hair and beauty at The Shivas Salon, Bhavnagar. Explore our studio and enquire about your next appointment.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
