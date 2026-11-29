# Findly — Lost & Found frontend

A responsive HTML/CSS/JavaScript frontend starter for the Java + MySQL Lost & Found project.

## Run it
1. Extract this folder.
2. Open `index.html` in a browser (or use VS Code Live Server).
3. Try reporting a lost/found item, searching the directory, submitting a claim, and changing the theme.

## Included
- Overview dashboard and summary cards
- Browse/search/filter lost and found reports
- Lost/found report form
- Claim request modal and My claims view
- Responsive layout for desktop, tablet and mobile
- Light, Dark and System theme selector (saved in localStorage)
- Demo items and browser-local demo persistence

## Important: current Java project integration
The Java files in the uploaded project use `Scanner` for console input and JDBC inside `DAO.java`. A browser cannot call those console methods or connect directly to MySQL safely.

To make this frontend use your real database, add a Java HTTP backend (for example Spring Boot or Java's built-in `HttpServer`) with REST endpoints, then replace the localStorage logic in `script.js` with `fetch()` calls.

Suggested API contract:
- `GET /api/items` — list items
- `POST /api/items` — create a lost/found report
- `POST /api/claims` — submit a claim
- `GET /api/claims?email=...` — list a user's claims
- `POST /api/users` — register a user

Suggested item JSON:
```json
{
  "itemName": "Black headphones",
  "description": "Black over-ear headphones",
  "color": "Black",
  "category": "Electronics",
  "userId": 1,
  "location": "Central Library",
  "type": "LOST_ITEM"
}
```

## Security notes
- Do not put MySQL username/password in frontend JavaScript.
- Do not expose claim proof or private contact details in public item listings.
- Validate input and authenticate users on the Java backend.
- Your existing `DAO.java` currently contains database credentials; move them to environment variables or a configuration file excluded from source control, and rotate the password if it has been shared.
