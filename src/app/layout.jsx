import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@/styles/global.css";
import "@/styles/animations.css";
import { SITE_URL } from "@/data/business";

const title = "sangam events & weddings | Wedding & Event Decor in Mysore";
const description =
  "sangam events & weddings in Mysore offers wedding and event decor, furniture, sound and lighting. Call 7483458246 or chat on WhatsApp.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: [
    "event decorators in Mysore",
    "wedding decoration Mysore",
    "stage decoration Mysore",
    "event lighting Mysore",
    "sound system rental Mysore",
    "event furniture rental Mysore",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "sangam events & weddings",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#FCF9EE" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
