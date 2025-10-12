from sqlalchemy import text
from app.core.db import get_db

class EventsDAO:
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

    def get_user_event_counts(self, user_id: int, movie_id: int) -> dict:
        query = text("""
            SELECT COUNT(*) AS count
            FROM user_events
            WHERE user_id = :user_id AND movie_id = :movie_id
        """)
        result = self.db.execute(query, {"user_id": user_id, "movie_id": movie_id}).mappings().all()
        return {"count": result[0]["count"]} if result else {"count": 0}
    
    def get_interaction_counts(self) -> dict:
        query = text("""
            SELECT user_id, movie_id, COUNT(*) as count FROM user_events GROUP BY user_id, movie_id ORDER BY user_id, movie_id
        """)
        return self.db.execute(query).mappings().all()

    def get_all_ratings(self) -> dict:
        query = text("""
            SELECT * FROM ratings
        """)
        return self.db.execute(query).mappings().all()