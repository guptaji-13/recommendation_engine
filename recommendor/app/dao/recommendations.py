from sqlalchemy import text
from app.core.db import get_db

class RecommenderDAO:
    def __init__(self, db):
        self.db = db

    def get_recent_user_events(self, user_id: int, limit: int = 50):
        query = text("""
            SELECT id, user_id AS "userId", movie_id AS "movieId", event_type AS "eventType", created_at AS "createdAt"
            FROM user_events
            WHERE user_id = :user_id
            ORDER BY created_at DESC
            LIMIT :limit
        """)
        return self.db.execute(query, {"user_id": user_id, "limit": limit}).mappings().all()

    def get_movie_by_ids(self, movie_ids: list):
        if not movie_ids:
            return []
        query = text("""
            SELECT * FROM movies
            WHERE id = ANY(:movie_ids)
        """)
        return self.db.execute(query, {"movie_ids": movie_ids}).mappings().all()
