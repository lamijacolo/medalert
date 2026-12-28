# MedAlert  SARAJEVO HORDE ZLA

**Organize. Track. Learn.**

MedAlert is a web app for keeping a list of the medicines you have at home. It shows which ones reach their expiry date next, creates reminders in the app and explains how to store and dispose of medicines responsibly.

![Dashboard drawn as a medicine cabinet with shelves for expired, expiring soon and valid medicines](docs/dashboard.png)

Project for CS412 Web Application Development, International University of Sarajevo.

> MedAlert organises records and shares general information. It does not give medical advice, suggest doses or decide whether a medicine is safe to use.

## The problem

- The OECD reports estimates that between 3% and 50% of household medicine becomes waste ([source](https://www.oecd.org/en/publications/management-of-pharmaceutical-household-waste_3854026c-en/full-report/component-4.html)).
- In Bosnia and Herzegovina pharmacies are not required to take old medicines back. Journalists asked 23 citizens in 2024, and 14 said they throw them in the ordinary bin ([source](https://inforadar.ba/?p=33327)).

| Goal | How the app helps |
| --- | --- |
| Less waste | The dashboard shows what you already own and what expires next, so you can check before you buy more. |
| Responsible disposal | Every expired medicine links to the disposal articles, including one about Bosnia and Herzegovina. A printable list helps when you take old medicines to a pharmacy. |
| Reliable information | Each article in the demo data links to its source (FDA, CDC, MedlinePlus, OECD, InfoRadar). |
| Privacy | Only a name and an email are required. Users can only reach their own records. |
| Accessibility | Full keyboard use, labels and error messages for screen readers, and statuses that are always written in words. |

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer. A database server is not required.

```bash
npm install
npm run seed     # creates the database and the demo data
npm run dev
```

Open http://localhost:5173.

| Account | Email | Password |
| --- | --- | --- |
| User | demo@example.com | Demo1234! |
| Admin | admin@example.com | Admin123! |

All medicine records in the demo data are invented. `npm run seed` deletes everything and starts again, so stop the server before you run it.

### Other commands

```bash
npm test         # unit and integration tests
npm run build    # builds the React app
npm start        # serves the API and the built app on http://localhost:4000
```

### Using a PostgreSQL server

Without any settings the app uses [PGlite](https://pglite.dev), which is PostgreSQL running inside Node.js, and stores its files in `server/data`. To use a normal PostgreSQL server:

```bash
docker compose up -d
cp server/.env.example server/.env    # then set DATABASE_URL in that file
npm run seed
```

The SQL is the same in both cases.

## Technology

| Part | Technology |
| --- | --- |
| Frontend | React 19, React Router, Tailwind CSS, Vite |
| Backend | Node.js, Express 5 |
| Server-side page | Handlebars (the printable list for the pharmacy) |
| Database | PostgreSQL (`pg` or PGlite), plain SQL with parameters |
| Login | express-session with a cookie, bcrypt |
| Tests | Vitest, Supertest |

### Course topics in the code

| Week | Topic | Where to look |
| --- | --- | --- |
| 1, 2 | HTML and CSS: tables, forms, lists | `MedicineListPage.jsx`, `server/views`, `server/public/print.css` |
| 3 | Tailwind | `client/src/styles.css` and all components |
| 4 | Functions, conditions, loops | `server/src/services/expiryService.js` |
| 5 | DOM, events, JSON | `useForm.js` (moves focus to the first wrong field), `server/public/print.js` |
| 6 | Client-side validation, error messages, accessibility | `client/src/utils/validation.js`, `Field.jsx` |
| 7 | Classes, modules, async/await, Fetch, SPA | `FormCheck.js`, `SessionStore.js`, `client/src/api/client.js` |
| 9 to 11 | React components, state, effects, context, routing | `client/src` |
| 12 | Node and Express | `server/src/app.js`, `server/src/routes` |
| 13 | Handlebars | `server/views/pharmacy-list.hbs`, `pharmacyListController.js` |
| 14 | Form handling | `server/src/validation`, `middleware/validate.js` |
| 15 | Cookies and sessions | `middleware/session.js`, `middleware/auth.js`, `authController.js` |

PostgreSQL and the automated tests are not in the course plan. They come from our project proposal.

## Structure

```
client/src
  api/          fetch wrapper and the useApi hook
  components/   reusable parts of the interface
  context/      logged-in user and unread reminders
  pages/        one file per page
  utils/        dates, labels and form validation
server/src
  routes/        URLs and which middleware they use
  middleware/    login, admin role, validation, errors
  controllers/   read the request and send the response
  services/      business rules (expiry status, reminders)
  repositories/  SQL queries
  validation/    checks for every form
  db/            connection, schema, session store, demo data
server/views    Handlebars templates
server/public   CSS and JavaScript for the printable page
server/tests    unit and integration tests
docs            architecture, API and manual test plan
```

More detail: [architecture](docs/ARCHITECTURE.md), [API](docs/API.md), [manual tests](docs/MANUAL_TESTS.md).

## Expiry status

| Status | Rule |
| --- | --- |
| Expired | The expiry date is before today |
| Expiring soon | The expiry date is today or within the next 30 days |
| Valid | The expiry date is later than that |

The limit is set with `EXPIRING_SOON_DAYS`. "Today" is calculated in the time zone from `APP_TIMEZONE` (default `Europe/Sarajevo`).

## Photos

The photos are free photos from [Unsplash](https://unsplash.com/license) by Mathias Reding, Melany (tuinfosalud.com), Towfiqu barbhuiya, Denise Chan, Christine Sandu, Volodymyr Hryshchenko and Laurynas Me. Their addresses are in `client/src/utils/photos.js`. They load from the Unsplash server, so without internet the app works but shows a plain colour in their place.

## Known limits

- Reminders appear inside the app only. There is no email or push notification.
- The user enters the expiry date by hand. There is no barcode or photo scanning.
- Passwords cannot be reset yet, because that needs an email service.
