# Northshore Academy – Hani-version

Detta projekt är en **Single Page Application (SPA)** byggd med **Vanilla JavaScript och ES6-moduler**.
Applikationen använder **JSON Server som REST API** och innehåller även en **TypeScript-modul testad med TDD**.

Projektet simulerar en utbildningsplattform där användare kan:

* se kurser
* boka kurser
* se populära kurser

En **adminpanel** gör det möjligt att skapa och ta bort kurser.

---

# Starta projektet

Installera dependencies:

```
npm install
```

### Starta REST API (JSON Server)

```
npm run dev:api
```

API körs på:

```
http://localhost:3000
```

### Starta frontend (Vite)

```
npm run dev
```

Appen körs på:

```
http://localhost:5173
```

### Köra tester (TDD)

```
npm run test
```

---

# Funktioner

* Visa alla kurser
* Visa kursdetaljer
* Visa populära kurser
* Boka kurs (sparas i `/bookings`)
* Admin kan skapa nya kurser
* Admin kan ta bort kurser
* Dublettskydd via `courseNumber`
* Login / logout för admin
* Loading-indikator vid API-anrop
* Felhantering om API inte körs

---

# Tekniker

Projektet använder:

* Vanilla JavaScript
* ES6-moduler
* JSON Server (REST API)
* TypeScript (valideringsmodul)
* Vitest (TDD tester)
* Vite (dev server)

---

# Mappar

```
src/                frontend kod
src/pages/          SPA-sidor
src/api/            REST-anrop (DRY)
src/ts/             TypeScript-moduler (VG)
tests/              Vitest tester (TDD)
public/img/         kursbilder
css/                styling
```

---

# API Endpoints

JSON Server innehåller:

```
/courses
/users
/bookings
```

---

# Krav som uppfylls

* Vanilla JavaScript
* ES6-moduler
* JSON Server REST API
* DRY (Don't Repeat Yourself)
* KISS (Keep It Simple)
* TypeScript-modul
* Test Driven Development (Vitest)


## Version

Detta är den omdöpta och omstylade versionen: **Hani**.
