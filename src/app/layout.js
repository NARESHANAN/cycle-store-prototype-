import "./globals.css";

export const metadata = {
  title: "Sri Murugan Cycles | Digital Catalog",
  description:
    "Explore bicycles, spares, and express servicing at Sri Murugan Cycles in Chennai.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
