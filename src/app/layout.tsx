// import type { Metadata } from "next";
// import SplashCursor from "@/components/SplashCursor";

// import "./globals.css";
// import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
// import ErrorReporter from "@/components/ErrorReporter";
// import Script from "next/script";

// export const metadata: Metadata = {
//   title: "Sahil's Portfolio",
//   description: "Welcome to Sahil Vashisth's Portfolio Site!",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <head>
//                 {process.env.NODE_ENV === "development" && (
//           <Script
//             src="//unpkg.com/react-grab/dist/index.global.js"
//             crossOrigin="anonymous"
//             strategy="beforeInteractive"
//             data-enabled="true"
//           />
//         )}
//       </head>
//       <body className="antialiased">
//         <ErrorReporter />
//         <Script
//           src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
//           strategy="afterInteractive"
//           data-target-origin="*"
//           data-message-type="ROUTE_CHANGE"
//           data-include-search-params="true"
//           data-only-in-iframe="true"
//           data-debug="true"
//           data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
//         />
//         {children}
//         <VisualEditsMessenger />
//       </body>
//     </html>
//   );
// }
import type { Metadata } from "next";
import "./globals.css";

import SplashCursor from "@/components/SplashCursor";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Sahil's Portfolio",
  description: "Welcome to Sahil Vashisth's Portfolio Site!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
            data-enabled="true"
          />
        )}
      </head>

      <body className="antialiased">
        {/* 🔥 Splash Cursor (must be first in body) */}
        <SplashCursor
          SIM_RESOLUTION={96}
          DYE_RESOLUTION={1024}
          SPLAT_FORCE={4000}
          SPLAT_RADIUS={0.15}
          DENSITY_DISSIPATION={3}
          VELOCITY_DISSIPATION={2}
          PRESSURE_ITERATIONS={15}
          SHADING={true}
          TRANSPARENT={true}
        />

        <ErrorReporter />

        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />

        {children}

        <VisualEditsMessenger />
      </body>
    </html>
  );
}
