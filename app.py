import os
from flask import Flask, jsonify, request, render_template
import requests

try:
    # Load .env if present
    from dotenv import load_dotenv  # type: ignore
    load_dotenv()
except Exception:
    pass


def create_app():
    app = Flask(__name__, static_folder="static", template_folder="templates")

    @app.route("/")
    def index():
        return render_template("index.html")

    @app.get("/api/weather")
    def get_weather():
        city = request.args.get("city", type=str)
        if not city:
            return jsonify({"error": "Missing required query param 'city'"}), 400

        api_key = os.getenv("OPENWEATHER_API_KEY")
        if not api_key:
            return (
                jsonify(
                    {
                        "error": "Server not configured with OPENWEATHER_API_KEY",
                        "hint": "Create a .env file with OPENWEATHER_API_KEY=your_key",
                    }
                ),
                500,
            )

        try:
            resp = requests.get(
                "https://api.openweathermap.org/data/2.5/weather",
                params={"q": city, "appid": api_key, "units": "metric"},
                timeout=10,
            )
        except requests.RequestException as e:
            return jsonify({"error": "Upstream request failed", "detail": str(e)}), 502

        if resp.status_code != 200:
            try:
                payload = resp.json()
            except Exception:
                payload = {"message": resp.text}
            return (
                jsonify(
                    {
                        "error": "OpenWeather API error",
                        "status": resp.status_code,
                        "payload": payload,
                    }
                ),
                502,
            )

        data = resp.json()

        result = {
            "city": data.get("name"),
            "country": (data.get("sys") or {}).get("country"),
            "description": (data.get("weather") or [{}])[0].get("description"),
            "icon": (data.get("weather") or [{}])[0].get("icon"),
            "temp": (data.get("main") or {}).get("temp"),
            "feels_like": (data.get("main") or {}).get("feels_like"),
            "temp_min": (data.get("main") or {}).get("temp_min"),
            "temp_max": (data.get("main") or {}).get("temp_max"),
            "humidity": (data.get("main") or {}).get("humidity"),
            "wind_speed": (data.get("wind") or {}).get("speed"),
        }

        return jsonify(result)

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)), debug=True)

