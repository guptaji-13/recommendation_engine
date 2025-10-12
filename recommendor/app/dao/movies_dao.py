from sqlalchemy import text
from app.core.db import get_db

class MoviesDAO:
    def __init__(self, db):
        self.db = db

    def get_movie_by_ids(self, movie_ids: list):
        if not movie_ids:
            return []
        query = text("""
            SELECT * FROM movies
            WHERE id = ANY(:movie_ids)
        """)
        return self.db.execute(query, {"movie_ids": movie_ids}).mappings().all()
    
    def get_all_movies_for_df(self):
        query = text("""
            SELECT id, genres, actors, keywords
            FROM movies
        """)
        return self.db.execute(query).mappings().all()
    
    def get_all_movies(self):
        query = text("""
            SELECT *
            FROM movies
        """)
        return self.db.execute(query).mappings().all()
    
    def get_genre_count(self):
        query = text("""
            SELECT count(*) from genres
        """)
        result = self.db.execute(query).mappings().first()
        return result["count"] if result and result["count"] is not None else 0
    
    def get_actor_count(self):
        query = text("""
            SELECT count(*) from actors
        """)
        result = self.db.execute(query).mappings().first()
        return result["count"] if result and result["count"] is not None else 0
    
    def get_keyword_count(self):
        query = text("""
            SELECT count(*) from keywords
        """)
        result = self.db.execute(query).mappings().first()
        return result["count"] if result and result["count"] is not None else 0
    
    def get_users_genres(self, user_id: int):
        query = text("""
            SELECT array_agg(distinct elem) AS genres
            FROM (
                SELECT unnest(genres) AS elem
                FROM movies
                WHERE id in (select movie_id from user_events where user_id = :user_id)
            ) AS sub;
        """)
        return self.db.execute(query, {"user_id": user_id}).mappings().all()
    
    def get_users_actors(self, user_id: int):
        query = text("""
            SELECT array_agg(distinct elem) AS actors
            FROM (
                SELECT unnest(actors) AS elem
                FROM movies
                WHERE id in (select movie_id from user_events where user_id = :user_id)
            ) AS sub;
        """)
        return self.db.execute(query, {"user_id": user_id}).mappings().all()
    
    def get_users_keywords(self, user_id: int):
        query = text("""
            SELECT array_agg(distinct elem) AS keywords
            FROM (
                SELECT unnest(keywords) AS elem
                FROM movies
                WHERE id in (select movie_id from user_events where user_id = :user_id)
            ) AS sub;
        """)
        return self.db.execute(query, {"user_id": user_id}).mappings().all()