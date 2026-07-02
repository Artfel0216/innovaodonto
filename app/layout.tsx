import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InnovaOdonto - Odontologia de Excelência em São Paulo",
  description:
    "Cuide do seu sorriso com atendimento odontológico de excelência. Agende sua consulta em poucos minutos e receba um atendimento humanizado e personalizado.",
  keywords: [
    "dentista",
    "odontologia",
    "clínica odontológica",
    "implante dentário",
    "clareamento dental",
    "ortodontia",
    "São Paulo",
    "InnovaOdonto",
  ],
  authors: [{ name: "InnovaOdonto" }],
  openGraph: {
    title: "InnovaOdonto - Odontologia de Excelência",
    description:
      "Cuide do seu sorriso com atendimento odontológico de excelência. Agende sua consulta agora.",
    url: "https://www.innovaodonto.com.br",
    siteName: "InnovaOdonto",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "InnovaOdonto - Odontologia de Excelência",
    description:
      "Cuide do seu sorriso com atendimento odontológico de excelência.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "health",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "InnovaOdonto",
  description:
    "Clínica odontológica com atendimento humanizado e equipamentos modernos.",
  url: "https://www.innovaodonto.com.br",
  telephone: "(11) 99999-9999",
  email: "contato@innovaodonto.com.br",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Odontologia, 123 - Sala 45",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01001-000",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "13:00",
    },
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
