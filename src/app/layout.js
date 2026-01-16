import "./globals.css";
import { Providers } from "@/providers/Providers";

export const metadata = {
  title: "Employment Service",
  description: "Employment Service",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`antialiased`}
      >
        <Providers >
          {children}
        </Providers>
      </body>

    </html>
  );
}

