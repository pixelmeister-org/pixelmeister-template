# pixelmeister Template

Startpunkt für neue Kundenprojekte auf der pixelmeister-Plattform.

## Verwendung

1. Aus diesem Template ein neues Repo erstellen (GitHub: "Use this template").
2. Lokal klonen, Pakete installieren: `npm install`
3. Env-Variablen setzen (siehe unten).
4. Entwicklung: `npm run dev`

## Konventionen

### EditKit im Root-Layout

Der pixelmeister-Editor benötigt `<EditKit />` im Root-Layout (`app/layout.tsx`).
EditKit ist in `editkit/edit-kit.tsx` definiert und wird automatisch mitgeliefert.
**Nicht entfernen** — ohne EditKit funktioniert der visuelle Editor nicht.

### data-edit-id

Jedes bearbeitbare Element erhält das Attribut `data-edit-id="<eindeutiger-name>"`:

```tsx
<h1 data-edit-id="hero-title">Ihr Titel</h1>
<p data-edit-id="hero-text">Ihr Text</p>
<button data-edit-id="contact-cta">Jetzt anfragen</button>
```

- **Eindeutig** pro Seite — doppelte IDs führen zu falscher Zuordnung im Editor.
- **Beschreibend** — der Name beschreibt den Inhalt (z. B. `services-text`, `hours`).
- Elemente ohne `data-edit-id` sind im Editor wählbar, aber nicht über den Agent adressierbar.

### proxy.ts (Middleware)

`proxy.ts` ist die Next.js 16 Middleware-Datei (Export-Name: `proxy`).
Sie schützt die Sandbox-URL im Editier-Modus via `pm_token`-Cookie.
**Nicht umbenennen oder den Export-Namen ändern.**

### npm-Scripts

| Befehl | Beschreibung |
|---|---|
| `npm run dev` | Lokaler Entwicklungsserver |
| `npm run build` | Produktions-Build |
| `npm start` | Produktionsserver starten |

## Env-Variablen

| Variable | Seite | Beschreibung |
|---|---|---|
| `PIXELMEISTER_EDIT_MODE` | Server | `"1"` wenn Sandbox im Editier-Modus |
| `PIXELMEISTER_PREVIEW_TOKEN` | Server | Geheimes Token für Sandbox-Zugriff |
| `NEXT_PUBLIC_PIXELMEISTER_EDIT_MODE` | Client | `"1"` wenn EditKit aktiv sein soll |
| `NEXT_PUBLIC_PIXELMEISTER_PORTAL_ORIGIN` | Client | URL des pixelmeister-Portals (für postMessage) |

Diese Variablen werden automatisch von der pixelmeister-Plattform beim Hochfahren
einer Sandbox gesetzt — bei lokalem Entwickeln sind sie optional.
