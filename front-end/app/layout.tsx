import "./globals.css";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

export const metadata = {
  title: "Flexity AI Search",
  description: "Perplexity-style AI search with citations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className=" min-h-screen w-full bg-[#0B0F14] text-[#E5E7EB] antialiased overflow-x-hidden selection:bg-blue-500/20 selection:text-blue-200 motion-safe:transition-colors motion-safe:duration-200"
      >
        {children}
      </body>
    </html>
  );
}
