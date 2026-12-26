# API

All paths start with `/api`. Bodies and answers are JSON. Errors look like this:

```json
{ "error": { "message": "Check the highlighted fields.", "fields": { "name": "Name is required." } } }
```

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | public | Create an account and log in |
| POST | `/auth/login` | public | Log in |
| POST | `/auth/logout` | public | Log out |
| GET | `/auth/me` | user | Current user |
| GET | `/dashboard` | user | Counts, timeline, recent records, unread reminders |
| GET | `/medicines` | user | List. Query: `q`, `status`, `category`, `sort`, `order` |
| GET | `/medicines/categories` | user | Categories the user has entered |
| POST | `/medicines` | user | Add a medicine |
| GET | `/medicines/:id` | user | One medicine with its reminders |
| PUT | `/medicines/:id` | user | Change a medicine |
| DELETE | `/medicines/:id` | user | Delete a medicine |
| GET | `/notifications` | user | List reminders |
| PATCH | `/notifications/:id/read` | user | Mark one as read |
| PATCH | `/notifications/read-all` | user | Mark all as read |
| GET | `/articles` | public | Published articles. Query: `q`, `category` |
| GET | `/articles/categories` | public | Article categories |
| GET | `/articles/:id` | public | One published article |
| GET | `/admin/articles` | admin | All articles, including drafts |
| POST | `/admin/articles` | admin | Create an article |
| GET, PUT, DELETE | `/admin/articles/:id` | admin | Read, change or delete an article |
| POST | `/admin/categories` | admin | Create a category |
| PUT, DELETE | `/admin/categories/:id` | admin | Change or delete a category |

The page `/pharmacy-list` is not part of the JSON API. It returns HTML made with Handlebars and sends visitors without a session to `/login`.

`status` is `VALID`, `EXPIRING_SOON` or `EXPIRED`. `sort` is `name`, `createdAt` or `expiryDate`. `order` is `asc` or `desc`.

| Status code | Meaning |
| --- | --- |
| 400 | The input is not valid |
| 401 | Not logged in, or wrong email or password |
| 403 | Logged in, but not an admin |
| 404 | Does not exist, or belongs to another user |
| 409 | Conflict, for example the email is already registered |
| 429 | Too many login attempts |
