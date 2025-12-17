
# URL Shortener (TinyURL-like)

## How to Run

```
cd server
npm install
node server.js
```

Server runs on http://localhost:3000

## Create Short URL

```
POST /shorten
Content-Type: application/json

{
  "longUrl": "https://www.google.com"
}
```

## Redirect

Open:
```
http://localhost:3000/<shortCode>
```

## Notes
- In-memory storage
- Collision-resistant random IDs
- Designed for interview demonstration
