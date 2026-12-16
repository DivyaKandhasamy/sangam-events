import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/lato/300.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@/styles/global.css";
import "@/styles/animations.css";
import { business } from "@/data/business";

export const metadata = {
  title: `${business.name} | Decor, Furniture, Sounds & Lightings in Mysore`,
  description:
    "Sangam Events creates beautifully designed celebrations in Mysore with decor, furniture, sounds and lightings.",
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
