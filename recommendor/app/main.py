from fastapi import FastAPI
from app.routers import recommendations, train

app = FastAPI(title="Movie Recommendation Service")

app.include_router(recommendations.router)
app.include_router(train.router)

@app.get("/")
def root():
    return {"message": "Movie Recommender Service is running!"}
