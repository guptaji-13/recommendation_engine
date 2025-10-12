from typing import List
import pandas as pd
from app.dao.events_dao import EventsDAO
from app.dao.movies_dao import MoviesDAO
from app.services.ml_pipeline import MetadataAnnoyIndex, CandidateRanker

class RecommenderService:
    def __init__(self, db):
        self.events_dao = EventsDAO(db)
        self.movies_dao = MoviesDAO(db)
        max_genre = self.movies_dao.get_genre_count()
        max_actor = self.movies_dao.get_actor_count()
        max_keyword = self.movies_dao.get_keyword_count()
        embedding_dim = max_genre + max_actor + max_keyword
        self.annoy = MetadataAnnoyIndex(embedding_dim, annoy_path="annoy_metadata.ann")
        self.rank_model = CandidateRanker()
        self.annoy.load_index()
        self.rank_model.load_model()

    def recommend(self, user_id: int, top_k: int = 10) -> List[int]:
        # 1️⃣ Fetch recent user events
        events = self.events_dao.get_recent_user_events(user_id)
        if not events:
            return []
        # 2️⃣ Collect candidates from metadata similarity
        candidates = set()
        for e in events:
            arr = self.annoy.get_candidates(e["movieId"], top_n=50)
            candidates.update(arr)

        candidates = list(candidates)
            
        # 3️⃣ Prepare user-movie feature vectors
        X_candidates = self._prepare_features(user_id, candidates)

        # 4️⃣ Score candidates with LightGBM
        scores = self.rank_model.score_candidates(X_candidates)
        print(scores.sort_values(ascending=False).head(10))

        # 5️⃣ Return top-K movie IDs
        top_movie_ids = scores.sort_values(ascending=False).head(top_k).index.tolist()
        top_movies = self.movies_dao.get_movie_by_ids(top_movie_ids)
        return top_movies

    def _prepare_features(self, user_id: int, movie_ids: List[int]) -> pd.DataFrame:
        """
        Create DataFrame with features for LightGBM:
        user_id, movie_id, user_event_counts, movie_popularity, vote_average, genre_match, etc.
        """
        features = []
        user_genres = self.movies_dao.get_users_genres(user_id)
        user_actors = self.movies_dao.get_users_actors(user_id)
        user_keywords = self.movies_dao.get_users_keywords(user_id)
        for m in movie_ids:
            movie = self.movies_dao.get_movie_by_ids([m])[0]
            user_events = self.events_dao.get_user_event_counts(user_id, m)
            features.append({
                "user_id": user_id,
                "movie_id": m,
                "popularity": movie["popularity"],
                "vote_count": movie["vote_count"],
                "vote_average": movie["vote_average"],
            })
        return pd.DataFrame(features).set_index("movie_id")
