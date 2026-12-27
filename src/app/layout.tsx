import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vesture Soft | Cloud data migration, security and application development",
  description:
    "Vesture Soft moves on-premises data and systems to the cloud, secures them and builds the applications that run on them. Established April 2008.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}
