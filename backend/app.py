from flask import Flask, jsonify, request
from pymongo import MongoClient
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb://localhost:27017/"
)

client = MongoClient(MONGO_URI)

db = client["incident_management"]
incidents_collection = db["incidents"]


@app.route("/")
def home():
    return jsonify({
        "application": "DevOps Incident Management",
        "status": "running"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "status": "healthy"
    })


@app.route("/api/incidents", methods=["GET"])
def get_incidents():

    incidents = []

    for incident in incidents_collection.find():
        incident["_id"] = str(incident["_id"])
        incidents.append(incident)

    return jsonify(incidents)


@app.route("/api/incidents", methods=["POST"])
def create_incident():

    data = request.json

    incident = {
        "title": data.get("title"),
        "severity": data.get("severity"),
        "service": data.get("service"),
        "description": data.get("description"),
        "status": "OPEN"
    }

    result = incidents_collection.insert_one(incident)

    return jsonify({
        "message": "Incident created successfully",
        "id": str(result.inserted_id)
    }), 201


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )