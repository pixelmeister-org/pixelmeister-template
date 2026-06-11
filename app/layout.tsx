// app/layout.tsx — pixelmeister Template-Repo
// EditKit wird hier im Root-Layout eingebunden — für jede Kundenseite erforderlich.
import { EditKit } from "../editkit/edit-kit";

export const metadata = { title: "Mein Unternehmen — pixelmeister" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body style={{ fontFamily: "Georgia, serif", margin: 0 }}>
        <EditKit />
        {children}
      </body>
    </html>
  );
}
