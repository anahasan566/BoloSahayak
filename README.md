# BoloSahayak

BoloSahayak is a voice-first prototype that helps people explore simple information about common Indian government services and schemes in Hindi or English.

## Features
- Hindi and English interface
- Voice input where supported by the browser
- Text transcript and sample guidance
- Read-aloud support where supported by the browser
- Mobile-friendly layout

## Run with Docker

From the repository root, run:

```bash
docker compose up --build
```

Then open http://localhost:8080

## Project structure

```text
.
├── app/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Important prototype notice

This is an educational prototype with sample information only. It is not an official government service and does not submit applications or verify eligibility. Users should confirm current rules and requirements through official government sources. Voice recognition availability depends on browser and device support.
