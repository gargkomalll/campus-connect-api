# CampusConnect API

![CI](https://github.com/gargkomalll/campus-connect-api/actions/workflows/ci.yml/badge.svg)

Express API for the CampusConnect application.

## Local development

```bash
npm ci
npm run dev
```

## Docker

```bash
docker build -t campus-api .
docker run --rm --env-file .env -p 3002:3001 campus-api
```

## Tests

```bash
npm test
```

## Deployment

- **Live API:** https://campus-connect-api-88vj.onrender.com
- **Health Check:** https://campus-connect-api-88vj.onrender.com/health

**Note:** Hosted on Render's free tier; the first request after inactivity can take up to 60 seconds to spin up.
