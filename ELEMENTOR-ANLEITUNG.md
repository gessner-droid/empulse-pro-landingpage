# empulse PRO+® Landingpage – Elementor Implementierungsanleitung

## Übersicht

Diese Landingpage ist als vollständige, statische HTML/CSS-Website geliefert und kann direkt im Browser geöffnet werden. Für die Nutzung in Elementor (WordPress) empfehlen sich folgende Vorgehensweisen.

---

## Option A: Direktes Einbinden als Custom HTML (empfohlen für schnelle Integration)

Jede Section ist als eigenständiger Container mit eindeutiger ID und CSS-Klasse strukturiert. Sie können den HTML-Code direkt in Elementor über das **HTML-Widget** einfügen.

### Vorgehen:
1. Erstellen Sie eine neue Seite in WordPress (Elementor Page Builder)
2. Fügen Sie den gesamten Inhalt des `<body>`-Tags aus `index.html` in ein **HTML-Widget** ein
3. Laden Sie den Inhalt des `style.css` in **Erscheinungsbild > Zusätzliches CSS** hoch
4. Laden Sie die Bilder aus `assets/images/` in die WordPress-Mediathek hoch und passen Sie die Bildpfade an

---

## Option B: Sektionsweise Implementierung in Elementor

Jede Section ist klar als Container gekennzeichnet und kann einzeln in Elementor nachgebaut werden.

### Section-Übersicht

| Section | Container-ID | Elementor-Empfehlung |
|---------|-------------|----------------------|
| Navigation | `#nav` | Elementor Pro Header |
| Hero | `#hero` | Section mit Hintergrundbild + Overlay |
| Marktproblem | `#problem` | 3-Spalten-Grid mit Icon-Boxen |
| Lösung | `#solution` | 2-Spalten-Layout: Bild + Text |
| Technologie | `#technology` | Section mit Hintergrundbild + 2-Spalten |
| Vorteile | `#benefits` | 3-Spalten-Grid mit Icon-Boxen |
| Zielgruppe | `#target` | 3-Spalten-Grid mit Icon-Boxen |
| Integration | `#integration` | 2-Spalten-Layout: Text + Bild |
| Vertrauen | `#trust` | 3-Spalten-Grid mit Testimonial-Boxen |
| CTA Final | `#cta-final` | Section mit Hintergrundbild + Formular |
| Footer | `#footer` | 3-Spalten-Footer |

---

## Farbschema (für Elementor Global Colors)

| Farbe | Hex-Code | Verwendung |
|-------|----------|------------|
| Hintergrund Dunkel | `#0a0c0f` | Primärer Seitenhintergrund |
| Hintergrund Mittel | `#111418` | Abwechselnde Sektionen |
| Hintergrund Karte | `#1a2030` | Card-Hintergründe |
| Akzent (Türkis) | `#00c8a0` | CTAs, Highlights, Icons |
| Gold | `#c9a96e` | Badge, Premium-Elemente |
| Text Primär | `#f0f4f8` | Haupttext, Headlines |
| Text Sekundär | `#8a9ab0` | Fließtext, Beschreibungen |
| Text Gedimmt | `#5a6a7a` | Hinweise, Footer |

---

## Typografie (für Elementor Global Fonts)

| Stil | Schriftart | Gewicht | Verwendung |
|------|-----------|---------|------------|
| Heading | Cormorant Garamond | 300–400 | Alle H1–H4 |
| Body | Inter | 300–700 | Fließtext, Labels, Buttons |

**Google Fonts Import:**
```
https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600;700&display=swap
```

---

## CTA-Formular Integration

Das Kontaktformular kann auf folgende Weisen in Elementor integriert werden:

1. **Elementor Pro Form Widget** – Felder entsprechend der HTML-Vorlage konfigurieren
2. **Calendly-Integration** – Den CTA-Button mit einem Calendly-Link verknüpfen (`https://calendly.com/...`)
3. **HubSpot / ActiveCampaign** – Formular-Embed-Code in das HTML-Widget einfügen

### Formular-Felder:
- Name (Pflichtfeld)
- Unternehmen/Konzept (Pflichtfeld)
- E-Mail (Pflichtfeld)
- Telefon (optional)
- Art des Konzepts (Dropdown, Pflichtfeld)
- Nachricht (optional)
- Datenschutz-Checkbox (Pflichtfeld)

---

## SEO-Optimierung

Die Seite ist auf folgende Keywords optimiert:
- **Primär:** Longevity System, Regeneration Konzept, Performance Technologie, Premium Longevity
- **Sekundär:** PEMF Technologie, Biohacking Studio, Longevity Center, Zelluläre Regeneration

**Meta-Tags (bereits im HTML enthalten):**
- Title: `empulse PRO+® | Das Premium Longevity System für Ihr Konzept`
- Description: `Das empulse PRO+® ist das führende PEMF-basierte Longevity System für Biohacking Studios, Longevity Center und Premium Wellness-Konzepte.`
- Open Graph Tags für Meta Ads (Facebook & Instagram)

---

## HWG-Konformität

Die Seite ist vollständig HWG-konform gestaltet:

1. **Keine Heilversprechen** – Alle Formulierungen nutzen „kann", „unterstützt", „fördert"
2. **Wellnessgerät-Positionierung** – Expliziter Hinweis auf Wellnessgerät in Solution-Section
3. **Footer-Disclaimer** – Vollständiger HWG-Hinweis im Footer
4. **Keine „wirkt gegen"-Formulierungen** – Ausschließlich positive Wellness-Sprache
5. **Kein Direktverkauf** – Ausschließlich Terminbuchung als Conversion-Ziel

---

## Conversion-Optimierung

Die Seite ist nach bewährten Conversion-Prinzipien aufgebaut:

- **Sticky Navigation** mit CTA-Button (erscheint beim Scrollen)
- **Sticky CTA-Bar** am unteren Bildschirmrand (erscheint nach Hero-Section)
- **Multiple CTAs** in jeder Section (alle verlinken auf `#cta-final`)
- **Urgency-Element** im Formular: „Beratungsslots begrenzt"
- **Trust-Elemente**: Testimonials, Marktdaten, HWG-Badge
- **Qualifizierungs-Dropdown** im Formular (nur Longevity-Konzepte)

---

## Technische Hinweise

- Alle Animationen sind CSS-basiert und laufen ohne JavaScript-Abhängigkeiten
- Das JavaScript (`main.js`) übernimmt: Scroll-Animationen, Sticky-Nav, Formular-Handling
- Die Seite ist vollständig responsiv (Mobile-First-Breakpoints bei 480px, 768px, 1024px)
- Bilder sind mit `loading="lazy"` für Performance optimiert
- Google Fonts werden über CDN geladen (Internet-Verbindung erforderlich)
