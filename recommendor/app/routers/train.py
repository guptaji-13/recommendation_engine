from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.dao.events_dao import EventsDAO
from app.dao.movies_dao import MoviesDAO
from app.services.ml_pipeline import MetadataAnnoyIndex, CandidateRanker  # Assuming it's saved there
import pandas as pd

ANNOY_PATH = "annoy_metadata.ann"
MAP_PATH = "movie_index_map.pkl"

router = APIRouter(prefix="/train", tags=["train"])

@router.get("/annoy")
def train_recommender(db: Session = Depends(get_db)):
    """
    Build and save the Annoy index using all movie metadata.
    """
    try:
        print("Training started...")
        events_dao = EventsDAO(db)
        movies_dao = MoviesDAO(db)
        movies = movies_dao.get_all_movies_for_df()  # Should return [{'id': ..., 'genres': [...], 'actors': [...], 'keywords': [...]}]
        if not movies:
            raise HTTPException(status_code=404, detail="No movies found in database")

        movies_df = pd.DataFrame(movies)

        MAX_GENRE = movies_dao.get_genre_count()
        MAX_ACTOR = movies_dao.get_actor_count()
        MAX_KEYWORD = movies_dao.get_keyword_count()
        # Determine embedding dimension automatically (optional)
        embedding_dim = MAX_GENRE + MAX_ACTOR + MAX_KEYWORD
        print(embedding_dim)

        annoy_index = MetadataAnnoyIndex(
            embedding_dim=embedding_dim,
            annoy_path=ANNOY_PATH,
            map_path=MAP_PATH,
            n_trees=10,
            metric="angular",
        )

        annoy_index.build_index(
            movies_df=movies_df,
            max_genre=MAX_GENRE,
            max_actor=MAX_ACTOR,
            max_keyword=MAX_KEYWORD,
        )

        return {"status": "success", "message": "Annoy index trained and saved successfully."}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    
@router.get("/lightgbm")
def train_lightgbm(db: Session = Depends(get_db)):
    """
    Build and save the Annoy index using all movie metadata.
    """
    try:
        print("Training started...")
        events_dao = EventsDAO(db)
        movies_dao = MoviesDAO(db)

        movies = movies_dao.get_all_movies()
        movies_df = pd.DataFrame(movies)
        ratings = events_dao.get_all_ratings()
        ratings_df = pd.DataFrame(ratings)
        if movies_df.empty or ratings_df.empty:
            raise ValueError("Movies or ratings table is empty")
        
        print(f"Movies: {len(movies_df)}, Ratings: {len(ratings_df)}")

        # Step 3: Merge ratings with movie metadata
        train_df = ratings_df.merge(movies_df, left_on="movie_id", right_on="id", how="inner")

        feature_cols = []
        if "popularity" in train_df.columns:
            feature_cols.append("popularity")
        if "vote_count" in train_df.columns:
            feature_cols.append("vote_count")
        if "vote_average" in train_df.columns:
            feature_cols.append("vote_average")

        X = train_df[feature_cols]
        y = train_df["rating"]

        # Train model
        ranker = CandidateRanker(model_path="lgb_model_metadata.pkl")
        ranker.train(X, y, train_df)


        return {"status": "success", "message": "LGB model trained and saved successfully."}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))