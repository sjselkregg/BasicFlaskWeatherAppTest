# Weather Dashboard (Flask + React)

A simple weather dashboard using a Flask backend and a lightweight React frontend (loaded via CDN, no Node build step).

## Features
- Search weather by city using OpenWeatherMap
- Clean, single-file React UI served by Flask
- Minimal setup: Python only

## Setup

1) Create and activate a virtual environment
- Windows (PowerShell):
  - `python -m venv .venv`
  - `.venv\\Scripts\\Activate.ps1`
- macOS/Linux:
  - `python3 -m venv .venv`
  - `source .venv/bin/activate`

2) Install dependencies
- `pip install -r requirements.txt`

3) Configure environment
- Copy `.env.example` to `.env` and set your OpenWeatherMap API key:
  - `OPENWEATHER_API_KEY=your_key_here`
  - Get a free key at https://openweathermap.org/api

## Run
- `python app.py`
- Open your browser to `http://127.0.0.1:5000`

## Endpoints
- `GET /api/weather?city=<name>` → returns simplified weather JSON

## Notes
- The frontend uses React from a CDN and plain JavaScript (no JSX). This avoids requiring Node or a bundler.
- If you prefer a full React build (Vite/CRA), we can scaffold that and configure Flask to serve the built assets.

