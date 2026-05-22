import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Raleway } from "next/font/google";



export const metadata: Metadata = {
  title: 'iSmile Dental Clinic LLC | Your Healthy Smile Starts Here',
  description: 'iSmile Dental Clinic provides comprehensive, patient-focused dental care including preventive, cosmetic, and pediatric services. Book your appointment today.',
  keywords: ["dental clinic, dentist, oral health, smile transformation, local dentist, family dentistry"],
  openGraph: {
    "title": "iSmile Dental Clinic LLC",
    "description": "Expert dental care in your local area. Focused on your health and comfort.",
    "siteName": "iSmile Dental Clinic LLC",
    "type": "website"
  },
};

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${raleway.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
