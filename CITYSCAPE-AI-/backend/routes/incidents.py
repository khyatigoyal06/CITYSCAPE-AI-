from fastapi import APIRouter, HTTPException

from schemas import IncidentCreate
from services import get_firestore_client, utc_timestamp

router = APIRouter(tags=["incidents"])


@router.post("/incidents")
def create_incident(payload: IncidentCreate) -> dict:
    firestore_client = get_firestore_client()

    if firestore_client is None:
        raise HTTPException(
            status_code=503,
            detail="Firestore is not configured. Add FIREBASE_CONFIG in backend/.env.",
        )

    incident_data = payload.model_dump()
    incident_data["createdAt"] = utc_timestamp()
    incident_ref = firestore_client.collection("incidents").add(incident_data)

    return {
        "status": "created",
        "incidentId": incident_ref[1].id,
        "incident": incident_data,
    }
