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
