# Dokumentation Faktencheck & Korrekturen

Dieses Dokument listet alle faktischen Fehler in der `dokumentation.pdf` auf und liefert korrigierte Abschnitte zum Ersetzen.

---

## Zusammenfassung aller Fehler

| # | Abschnitt | Behauptung (PDF) | Realitaet (Code) | Schwere |
|---|-----------|-----------------|-------------------|---------|
| 1 | 3.1 | FluentValidation wird verwendet | Nicht installiert, kein Package-Reference | Mittel |
| 2 | 3.1 | Swashbuckle (Swagger) fuer API-Doku | **Scalar** (v2.13.14) wird verwendet, nicht Swashbuckle | Mittel |
| 3 | 3.3 | shadcn/ui fuer fertige UI-Komponenten | Eigene Custom-Komponenten mit TailwindCSS, kein shadcn/ui | Mittel |
| 4 | 4.1 | Access Token Gueltigkeit: 1 Stunde | **24 Stunden** (`Jwt:ExpiryHours: "24"` in appsettings.json) | Hoch |
| 5 | 4.1 | Refresh Token 7 Tage, in DB gespeichert/invalidiert | Refresh Token ist ein **simpler Base64-Guid**, wird **nicht** in der DB gespeichert oder invalidiert | Hoch |
| 6 | 4.1 | `expiresIn: 3600` in Login-Response | Tatsaechlich `expiresIn` basiert auf 24h (86400), nicht 3600 | Mittel |
| 7 | 4.2 | 3 Rollen: Teacher, Admin, SchoolAdmin | Nur **2 Rollen**: Teacher und Admin. SchoolAdmin existiert nicht | Hoch |
| 8 | 4.3 | Passwoerter via bcrypt mit Cost Factor 12 gehasht | ASP.NET Identity Default = **PBKDF2**, nicht bcrypt | Hoch |
| 9 | 4.3 | API-Keys fuer externe Dienste verschluesselt in DB | API-Keys/IDs werden **im Klartext** gespeichert (z.B. `SchoolFoxSchoolId`, `WebUntisSchoolName`) | Hoch |
| 10 | 4.4 | Content-Security-Policy gesetzt | **Nicht implementiert** - kein CSP-Header im Code | Hoch |
| 11 | 4.4 | Rate Limiting bei Login | **Nicht implementiert** - kein Rate-Limiting-Package oder Middleware | Hoch |
| 12 | 4.4 | RBAC + OBAC, jeder Controller prueft Benutzeridentitaet | OBAC ist teilweise implementiert (TeacherId-Filter), aber **nicht konsistent** in allen Controllern | Mittel |
| 13 | 5.1 | SignalR Hub URL: `/approvalHub` | Tatsaechlich **`/hubs/approvals`** | Mittel |
| 14 | 5.1 | `_hubContext.Clients.User(teacherId).SendAsync("ApprovalAdded", ...)` | Verwendet **Groups**, nicht User: `Clients.Group($"teacher:{teacherId}")` | Mittel |
| 15 | 6.1 | API-Dokumentation URL: `https://api.lehrerleicht.at/swagger` | Verwendet **Scalar**, URL ist `/scalar/v1` | Mittel |
| 16 | 6.2 | Endpoint `POST /approvals/{id}/decide` | Existiert nicht. Tatsaechlich: `POST /approvals/{id}/approve` und `POST /approvals/{id}/reject` | Hoch |
| 17 | 6.2 | Endpoint `POST /approvals/batch/decide` | **Existiert nicht** | Hoch |
| 18 | 6.2 | Endpoint `GET /pending-actions` | **Existiert nicht** | Hoch |
| 19 | 6.2 | Endpoint `POST /pending-actions/{id}/retry` | **Existiert nicht** | Hoch |
| 20 | 6.2 | Endpoint `GET /personal-data/export` | **Existiert nicht** | Hoch |
| 21 | 6.2 | Endpoint `POST /account/delete` | **Existiert nicht** | Hoch |
| 28 | 6.2 | Endpunkt-Tabelle unvollstaendig | Viele existierende Endpoints fehlen in der Doku (siehe korrigierte Tabelle unten) | Mittel |
| 22 | 8.3 | Seed-Endpoint: `POST http://localhost:5000/api/seed` | Tatsaechlich **`POST /dev/seed`** auf Port **5045** | Mittel |
| 23 | 8.3 | Test-Login: `lehrer1@gymnasium-musterhausen.at / TestPassword123!` | Tatsaechlich **`dev@lehrerleicht.at / Dev12345!`** | Mittel |
| 24 | 9.1 | 3 Test-Ebenen implementiert (Unit, Integration, E2E) | **Nur Frontend-Unit-Tests** existieren (Vitest). Keine C#-Tests, keine Integration-Tests, keine E2E/Playwright-Tests | Hoch |
| 25 | 9.2 | C# Unit Test Beispiel mit `[TestMethod]` und Moq | **Keine C#-Tests existieren** - das Beispiel ist fiktiv | Hoch |
| 26 | 9.3 | E2E-Tests mit Playwright implementiert | **Playwright ist nicht installiert** und keine E2E-Tests existieren | Hoch |
| 27 | 3.2 | Vercel AI SDK wird verwendet | Nicht im Projekt. AI-Service (falls vorhanden) nutzt `@ai-sdk/anthropic` direkt | Niedrig |

---

## Korrigierte Abschnitte

### 3.1 Backend: C# / ASP.NET 10 (Approval Service) — KORREKTUR

**Original-Tabelle enthielt FluentValidation und Swashbuckle — beide werden nicht verwendet.**

Korrigierte Tabelle:

| Paket / Framework | Zweck |
|---|---|
| ASP.NET Core 10.0 | Web-Framework fuer REST API |
| Entity Framework Core 10.0 | ORM fuer Datenbankzugriff |
| ASP.NET Core Identity | Authentifizierung und Benutzerverwaltung |
| SignalR Core | Echtzeit-Kommunikation per WebSocket |
| Serilog | Strukturiertes Logging |
| Scalar | Interaktive API-Dokumentation (ersetzt Swagger UI) |
| Npgsql | PostgreSQL-Datenbankprovider |
| RabbitMQ.Client | Message-Queue-Anbindung |

> **Entfernt:** FluentValidation (nicht installiert), Swashbuckle/Swagger (Scalar wird stattdessen verwendet)

---

### 3.3 Frontend: SvelteKit — KORREKTUR

**Originaler Text:**
> TailwindCSS wird fuer das Styling verwendet, shadcn/ui fuer fertige UI-Komponenten.

**Korrigierter Text:**
> TailwindCSS wird fuer das Styling verwendet. Die UI-Komponenten (ApprovalCard, StatusBadge, PriorityBadge, FilterBar, Pagination, Toast, etc.) sind vollstaendig custom entwickelt. Es wird keine externe Komponentenbibliothek wie shadcn/ui eingesetzt. Die Echtzeit-Verbindung zum Backend laeuft ueber den offiziellen SignalR-Client (`@microsoft/signalr`).

---

### 4.1 Authentifizierung mit JWT — KORREKTUR

**Originaler Text:**
> Nach erfolgreichem Login erhaelt der Client einen kurzlebigen Access Token (Gueltigkeit: 1 Stunde) sowie einen Refresh Token (7 Tage). [...] Beim Erneuern des Tokens (Refresh) wird der alte Refresh Token in der Datenbank als ungueltig markiert und ein neuer ausgestellt.

**Korrigierter Text:**
> Nach erfolgreichem Login erhaelt der Client einen Access Token mit einer konfigurierbaren Gueltigkeit (Standard: 24 Stunden, konfigurierbar ueber `Jwt:ExpiryHours` in appsettings.json) sowie einen Refresh Token.
>
> **Hinweis zum aktuellen Stand:** Der Refresh Token ist derzeit als einfacher Base64-kodierter GUID implementiert und wird **nicht** in der Datenbank gespeichert oder bei Erneuerung invalidiert. Dies ist eine vereinfachte Implementierung fuer die Entwicklungsphase. Fuer den Produktivbetrieb muss eine sichere Refresh-Token-Verwaltung mit Datenbankspeicherung und Rotation implementiert werden.

Korrigiertes Code-Beispiel:
```
POST /api/auth/login
{ "email": "lehrer@schule.at", "password": "..." }

Response: { "accessToken": "eyJ...", "refreshToken": "r15g...", "expiresIn": 86400 }
```

---

### 4.2 Autorisierung (RBAC) — KORREKTUR

**Originaler Text:**
> Im System gibt es drei Rollen:
> - Teacher – Normale Lehrkraft
> - Admin – Schuladministration
> - SchoolAdmin – Schulleitung

**Korrigierter Text:**
> Im System gibt es zwei Rollen:
> - **Teacher** – Normale Lehrkraft, verwaltet ausschliesslich die eigenen Genehmigungen
> - **Admin** – Administratorzugriff auf systemweite Funktionen
>
> Zusaetzlich zur Rollenpruefung stellen wir sicher, dass ein Lehrer immer nur auf seine eigenen Daten zugreifen kann (Owner-based Access Control). Ein Lehrer kann also nie die Genehmigungen einer anderen Lehrkraft einsehen oder bearbeiten.

---

### 4.3 Datenverschluesselung — KORREKTUR

**Originaler Text:**
> Passwoerter werden nie im Klartext gespeichert, sondern mittels bcrypt gehasht (Cost Factor 12, mit automatischem Salt durch ASP.NET Identity). API-Keys fuer externe Dienste werden verschluesselt in der Datenbank abgelegt.

**Korrigierter Text:**
> Passwoerter werden nie im Klartext gespeichert, sondern ueber den Standard-Hashmechanismus von ASP.NET Identity gehasht (**PBKDF2** mit HMAC-SHA512, 100.000 Iterationen, automatischem Salt). Externe Identifikatoren wie `SchoolFoxSchoolId` und `WebUntisSchoolName` werden derzeit im Klartext in der Datenbank gespeichert. Fuer den Produktivbetrieb sollte eine Verschluesselung sensibler Konfigurationsdaten implementiert werden.

---

### 4.4 OWASP Top 10 — KORREKTUR

| OWASP-Risiko | Umsetzung im Projekt |
|---|---|
| SQL Injection | EF Core verwendet parametrisierte Queries, direktes SQL wird vermieden |
| Broken Authentication | JWT mit konfigurierbarer Laufzeit (24h), Account-Lockout nach 5 Fehlversuchen (15 Min Sperre). **Rate Limiting ist noch nicht implementiert.** |
| Sensitive Data Exposure | HTTPS/TLS fuer alle Verbindungen empfohlen, Passwoerter via PBKDF2 gehasht. **CSP-Header noch nicht gesetzt.** |
| Broken Access Control | `[Authorize]`-Attribute auf Controllern, TeacherId-basierter Zugriffsfilter |
| Security Misconfiguration | Getrennte appsettings-Dateien pro Umgebung, Secrets nicht in Git |
| XSS | SvelteKit escapet Ausgaben automatisch |
| Logging & Monitoring | Serilog mit strukturiertem Logging, ActionHistory als Audit-Trail |

> **Entfernt:** Behauptungen ueber Content-Security-Policy und Rate Limiting, da diese nicht implementiert sind.

---

### 5.1 Echtzeit-Kommunikation mit SignalR — KORREKTUR

**Originaler Code:**
```js
// Frontend: Verbindungsaufbau
const connection = new signalR.HubConnectionBuilder()
  .withUrl("/approvalHub", { accessTokenFactory: () => getJwt() })
  .withAutomaticReconnect([0, 2000, 5000, 10000])
  .build();
```

**Korrigierter Code:**
```js
// Frontend: Verbindungsaufbau
const connection = new signalR.HubConnectionBuilder()
  .withUrl("/hubs/approvals", { accessTokenFactory: () => getJwt() })
  .withAutomaticReconnect([0, 2000, 5000, 10000])
  .build();
```

**Originaler Server-Code:**
```csharp
// Server: Benachrichtigung eines einzelnen Lehrers
await _hubContext.Clients.User(teacherId).SendAsync("ApprovalAdded", ...);
```

**Korrigierter Server-Code:**
```csharp
// Server: Benachrichtigung ueber Gruppen-basiertes Messaging
// Beim Verbindungsaufbau wird der Lehrer seiner Gruppe zugewiesen:
await Groups.AddToGroupAsync(Context.ConnectionId, $"teacher:{teacherId}");

// Benachrichtigung:
await _hubContext.Clients.Group($"teacher:{teacherId}").SendAsync("NewApproval", approval);
```

---

### 6.1 Basisdaten — KORREKTUR

| Eigenschaft | Wert |
|---|---|
| Base URL (lokal) | http://localhost:5045/api |
| Authentifizierung | Bearer Token (JWT) |
| Content-Type | application/json |
| API-Dokumentation | http://localhost:5045/scalar/v1 (Scalar, nicht Swagger) |

---

### 6.2 Endpunkt-Tabelle mit Teamzuordnung — KORREKTUR

**Die folgende Tabelle zeigt ALLE tatsaechlich implementierten Endpoints:**

**Auth (`/api/auth`)**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /api/auth/register | POST | Neuen Lehrer registrieren | Taner Aksoy |
| /api/auth/login | POST | Login, gibt JWT + Refresh Token zurueck | Taner Aksoy |
| /api/auth/refresh | POST | Erneuert Access Token per Refresh Token | Taner Aksoy |
| /api/auth/logout | POST | Client-seitiger Logout | Taner Aksoy |
| /api/auth/me | GET | Profil des eingeloggten Benutzers | Taner Aksoy |

**Teachers (`/api/teachers`)**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /api/teachers | GET | Alle aktiven Lehrer abrufen | Amine Kizilboga |
| /api/teachers/{id} | GET | Lehrerprofil inkl. Statistiken abrufen | Amine Kizilboga |
| /api/teachers/{id} | PUT | Lehrerprofil aktualisieren (nur eigenes) | Amine Kizilboga |
| /api/teachers/{id} | DELETE | Lehrer-Account deaktivieren | Amine Kizilboga |

**Approvals (`/api/approvals`)**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /api/approvals | GET | Liste aller Genehmigungen (paginiert, filterbar nach status/priority) | Taner Aksoy |
| /api/approvals/{id} | GET | Details einer Genehmigung inkl. History | Taner Aksoy |
| /api/approvals/{id}/approve | POST | Genehmigung erteilen | Taner Aksoy |
| /api/approvals/{id}/reject | POST | Genehmigung ablehnen | Taner Aksoy |
| /api/approvals/{id}/read | POST | Genehmigung als gelesen markieren | Taner Aksoy |
| /api/approvals/stats | GET | Statistiken (pending, approved, rejected) | Taner Aksoy |

**Actions (`/api/actions`)**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /api/actions/history | GET | Audit-Log aller Aktionen (paginiert) | Tolunay Keskin |
| /api/actions/history/{id} | GET | Details eines einzelnen Audit-Eintrags | Tolunay Keskin |
| /api/actions/by-student/{studentId} | GET | Aktionen fuer einen bestimmten Schueler | Tolunay Keskin |

**Notifications (`/api/notifications`)**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /api/notifications/preferences | GET | Benachrichtigungseinstellungen abrufen | Erik Heinzle |
| /api/notifications/preferences | PUT | Benachrichtigungseinstellungen aendern | Erik Heinzle |
| /api/notifications/register-device | POST | Geraet fuer Push-Benachrichtigungen registrieren | Erik Heinzle |
| /api/notifications/unregister-device | DELETE | Geraet fuer Push-Benachrichtigungen abmelden | Erik Heinzle |

**Schools (`/api/schools`)**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /api/schools | GET | Alle Schulen abrufen | Tolunay Keskin |
| /api/schools/{id} | GET | Schule nach ID abrufen | Tolunay Keskin |
| /api/schools | POST | Neue Schule erstellen | Tolunay Keskin |
| /api/schools/{id} | PUT | Schulinformationen aktualisieren | Tolunay Keskin |

**Infrastruktur**

| Endpunkt | Methode | Beschreibung | Verantwortlich |
|---|---|---|---|
| /health | GET | Health-Check | — |
| /health/ready | GET | Readiness-Check (DB) | — |
| /dev/seed | POST | Testdaten einspielen (nur Development) | — |

**SignalR**

| Endpunkt | Typ | Beschreibung |
|---|---|---|
| /hubs/approvals | WebSocket | Echtzeit-Updates fuer Genehmigungen |

> Hub-Methode: `SubscribeToSchool(schoolId)` — abonniert schulweite Benachrichtigungen.
> Auto-Gruppen: `teacher:{teacherId}` (automatisch bei Verbindung), `school:{schoolId}` (via SubscribeToSchool).

---

**Vergleich mit der Original-Doku — Endpoints die NICHT existieren:**
- `POST /approvals/{id}/decide` — stattdessen separate `/approve` und `/reject` Endpoints
- `POST /approvals/batch/decide` — nicht implementiert
- `GET /pending-actions` — nicht implementiert
- `POST /pending-actions/{id}/retry` — nicht implementiert
- `GET /personal-data/export` — nicht implementiert (DSGVO-Feature fehlt)
- `POST /account/delete` — nicht implementiert (DSGVO-Feature fehlt)

**Endpoints die existieren aber in der Original-Doku FEHLEN:**
- `POST /api/auth/register` — Registrierung
- `GET /api/auth/me` — Eigenes Profil
- `GET /api/teachers` — Alle Lehrer auflisten
- `DELETE /api/teachers/{id}` — Lehrer deaktivieren
- `GET /api/actions/history/{id}` — Einzelner Audit-Eintrag
- `GET /api/actions/by-student/{studentId}` — Aktionen nach Schueler
- `POST /api/notifications/register-device` — Push-Device registrieren
- `DELETE /api/notifications/unregister-device` — Push-Device abmelden
- `GET /api/schools/{id}` — Einzelne Schule
- `POST /api/schools` — Schule erstellen
- `PUT /api/schools/{id}` — Schule aktualisieren
- `GET /api/approvals/stats` — Genehmigungsstatistiken
- `GET /health` und `GET /health/ready` — Health-Checks

---

### 8.3 Seed-Daten fuer Tests — KORREKTUR

**Originaler Text:**
> Test-Login: lehrer1@gymnasium-musterhausen.at / TestPassword123!
> ```
> curl -X POST http://localhost:5000/api/seed -H "Content-Type: application/json"
> -d '{ "teacherCount": 10, "schoolCount": 2, "approvalsCount": 50 }'
> ```

**Korrigierter Text:**
> Test-Login: **dev@lehrerleicht.at / Dev12345!**
>
> Der Seed-Endpoint erstellt eine Demo-Schule "Dev Testschule Wien" (Code: DEV001) und einen Demo-Lehrer.
> ```
> curl -X POST http://localhost:5045/dev/seed
> ```
> **Hinweis:** Der Seed-Endpoint ist nur in der Development-Umgebung verfuegbar und akzeptiert keine Parameter — er erstellt immer die gleichen Testdaten.

---

### 9. Tests — KORREKTUR

**Originaler Text:**
> Wir haben drei Test-Ebenen implementiert: Unit Tests fuer die Businesslogik (Ziel: >=80 % Coverage), Integration Tests mit echten Datenbankcontainern ueber Testcontainers (Ziel: >=60 %) sowie E2E-Tests mit Playwright.

**Korrigierter Text:**
> Aktuell sind **Frontend-Unit-Tests** mit Vitest und @testing-library/svelte implementiert. Diese testen:
> - Auth-Store State-Management (`src/tests/auth/auth.test.ts`)
> - API-Client Utilities (`src/tests/api/client.test.ts`)
> - Komponenten-Rendering (`src/tests/components/StatusBadge.test.ts`)
>
> **Noch nicht implementiert:**
> - C# Unit Tests fuer den Approval Service (Backend)
> - Integration Tests mit Testcontainers
> - E2E-Tests mit Playwright

**9.2 Beispiel: Unit Test (Approval Service) — KORREKTUR**

Das im PDF gezeigte C#-Testbeispiel mit `[TestMethod]` und Moq ist **fiktiv** — es existieren keine C#-Tests im Repository. Das Beispiel sollte entweder entfernt oder explizit als geplant/konzeptionell gekennzeichnet werden.

**9.3 Beispiel: E2E-Test (Playwright) — KORREKTUR**

Playwright ist **nicht installiert** und keine E2E-Tests existieren. Der beschriebene Test (Login-Vorgang + Genehmigungsentscheidung + SignalR-Echtzeitpruefung) ist konzeptionell, aber nicht implementiert.

**9.4 Tests ausfuehren — KORREKTUR**

```bash
# TypeScript / Frontend Tests (einzige existierende Tests)
cd services/web-frontend && bun test

# Mit Coverage
bun test --coverage

# C# Unit Tests — NOCH NICHT VORHANDEN
# dotnet test

# E2E Tests — NOCH NICHT VORHANDEN
# bun exec playwright test
```

---

### 10. Teamaufteilung — KORREKTUR

In der Tabelle fehlt bei zwei Zeilen der Name des Teammitglieds:

| Teammitglied | Entitaet(en) | Verantwortung |
|---|---|---|
| **Taner Aksoy** | Approval | Genehmigungsverwaltung, Statuswechsel, Validierung, SignalR-Integration |
| Amine Kizilboga | Teacher, NotificationPreference | Lehrerprofil, Benachrichtigungseinstellungen, Frontend-Profilseite |
| Tolunay Keskin | Auth, School | JWT-Authentifizierung, Refresh Token Rotation, Schulkonfiguration, Admin-Endpunkte |
| **Erik Heinzle** | ActionHistory, PendingAction | Audit-Log, Fehlerbehandlung, Retry-Mechanismus, Queue-Management |

> **Hinweis:** Die Original-Tabelle hatte bei Zeile 1 und 4 leere Teammitglied-Felder. Die obige Zuordnung basiert auf der Endpoint-Tabelle und den Git-Commits.

---

## Abschnitte ohne Fehler

Die folgenden Abschnitte sind grundsaetzlich korrekt und muessen nicht ueberarbeitet werden:

- **1. Ueberblick** (1.1 Kernkonzept, 1.2 Zielgruppe, 1.3 Funktionale Anforderungen) — korrekt
- **2. Systemarchitektur** (2.1, 2.2 Komponententabelle, 2.3 Datenfluss) — korrekt als Konzept/Planung
- **3.2 Backend: TypeScript / Node.js** — korrekt (beschreibt geplante Services)
- **3.4 Infrastruktur** — korrekt (PostgreSQL 16, Redis 7, RabbitMQ 3, Docker)
- **4.5 Audit Logging** — korrekt (ActionHistory-Tabelle existiert)
- **5.2 Message Queue mit RabbitMQ** — korrekt
- **6.3 Fehlerbehandlung** — HTTP-Statuscodes sind plausibel
- **7. Datenschutz und DSGVO** — konzeptionell korrekt, aber Endpoints fuer Betroffenenrechte (7.3) sind nicht implementiert
- **8.1 Voraussetzungen** — korrekt
- **8.2 Projekt starten** — grundsaetzlich korrekt (Port sollte 5045 statt 5000 sein)
- **11. Glossar** — korrekt
