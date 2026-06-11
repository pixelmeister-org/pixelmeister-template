// app/page.tsx — pixelmeister Template-Repo
// Platzhalter-Sektionen: jede hat ein data-edit-id für den pixelmeister-Editor.
export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 48 }}>
      {/* Hero-Bereich */}
      <section style={{ marginBottom: 48 }}>
        <h1 data-edit-id="hero-title">Ihr Unternehmensname</h1>
        <p data-edit-id="hero-text">
          Kurze Beschreibung Ihres Angebots — was Sie tun und für wen.
        </p>
      </section>

      {/* Leistungen */}
      <section style={{ marginBottom: 48 }}>
        <h2 data-edit-id="services-title">Unsere Leistungen</h2>
        <p data-edit-id="services-text">
          Beschreiben Sie hier Ihre wichtigsten Leistungen oder Produkte.
        </p>
      </section>

      {/* Kontakt / CTA */}
      <section>
        <h2 data-edit-id="contact-title">Kontakt</h2>
        <p data-edit-id="contact-text">
          Nehmen Sie jetzt Kontakt auf — wir freuen uns auf Ihre Anfrage.
        </p>
        <button
          data-edit-id="contact-cta"
          style={{ background: "#1a1a1a", color: "#fff", padding: "12px 24px", border: 0, cursor: "pointer" }}
        >
          Jetzt anfragen
        </button>
      </section>
    </main>
  );
}
