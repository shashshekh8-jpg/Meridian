from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import routes, websockets

app = FastAPI(title="Meridian Mempool")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Strictly managed for demo/production synchronization
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(routes.router)
app.include_router(websockets.router)

@app.get("/health")
async def health_check():
    return {"status": "alive"}
