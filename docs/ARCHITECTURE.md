# Architecture

```mermaid
flowchart LR
  UI[React pages] --> C[API client]
  C -->|HTTP + cookie| R[Routes]
  R --> M[Middleware]
  M --> K[Controllers]
  K --> S[Services]
  S --> P[Repositories]
  P --> D[(PostgreSQL)]
```

Each layer only calls the next one. Services do not know about HTTP, and repositories do not contain business rules. This is why the expiry rule can be tested without a server or a database.

## One request, step by step

`POST /api/medicines` with a name and an expiry date:

1. `app.js` sends every `/api/medicines` request through `requireAuth`, which reads the user id from the session and loads the user.
2. `routes/medicineRoutes.js` runs `validate({ body: medicineForm })`. Wrong input stops here with status 400 and one message per field.
3. `controllers/medicineController.js` calls the service with the user id and the cleaned data.
4. `services/medicineService.js` saves the record, creates a reminder if one is needed and adds the status.
5. `repositories/medicineRepository.js` runs the `INSERT` with parameters.
6. The controller answers with status 201 and the new medicine.

## Database

```mermaid
erDiagram
  users ||--o{ medicines : owns
  users ||--o{ notifications : receives
  medicines ||--o{ notifications : causes
  categories ||--o{ articles : contains
  users |o--o{ articles : writes
```

There is also a `sessions` table for logins. Its `data` column holds the user id, and expired rows are removed when a session is saved.

Deleting a user deletes their medicines and reminders. Deleting a medicine deletes its reminders. A category with articles cannot be deleted.

`articles` has three columns that were not in the proposal: `summary`, `source_name` and `source_url`. The source is stored so that readers can check the information.

## Decisions

| Decision | Reason |
| --- | --- |
| The status is calculated and never stored | It changes with the date. A stored value would be wrong the next day. |
| Expiry dates stay `YYYY-MM-DD` text | A JavaScript `Date` also has a time and a time zone, and could move the date by one day. |
| Reminders are created when the user opens the app or saves a medicine | They are only shown in the app, so a background job would add work without a benefit. |
| `UNIQUE (medicine_id, type)` on reminders | The database guarantees that there are no duplicates. |
| Sessions and not JWT | We learned sessions in class, and logout really ends a session: its row is deleted, so the old cookie stops working. |
| Sessions are stored in PostgreSQL | The default store keeps them in memory and loses them when the server restarts. |
| The user is loaded from the database on each request | A changed role or a deleted account works immediately, not at the next login. |
| Another user's record gives 404, not 403 | 403 would confirm that the record exists. |
| Plain SQL and not an ORM | The schema has five tables, and we wanted to see and explain every query. |
| One page uses Handlebars and not React | A list for printing needs no interaction, so the server can send it as finished HTML. |
| Forms are checked in the browser and on the server | The browser gives a quick answer. The server is the real check, because a request can be sent without our page. |
| Article text is not HTML | React shows it as text, so an article cannot run scripts. |
| Status is filtered in the service, the other filters in SQL | The rule stays in one place. A household list is small, so this is fast enough. |

## Security

- Passwords are hashed with bcrypt (12 rounds).
- The session cookie is HttpOnly (scripts cannot read it) and SameSite=Strict (other websites cannot make the browser send it).
- The session id changes at every login, which prevents session fixation.
- Login and registration are limited to 20 failed attempts in 15 minutes per IP address.
- All SQL values are parameters. Sort columns come from a fixed list.
- Helmet sets security headers, including a Content Security Policy.
- Server errors are logged. The client only gets a general message.
- In production set `NODE_ENV=production`, a long random `SESSION_SECRET`, and `COOKIE_SECURE=true` with HTTPS.
