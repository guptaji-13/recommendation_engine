import numpy as np
import pandas as pd
from annoy import AnnoyIndex
import lightgbm as lgb
import pickle
from typing import List, Dict
import os

class MetadataAnnoyIndex:
    def __init__(
        self,
        embedding_dim: int,
        annoy_path: str = "annoy_metadata.ann",
        map_path: str = "movie_index_map.pkl",
        n_trees: int = 10,
        metric: str = "angular",
    ):
        """
        embedding_dim: dimension of the feature vectors (must be consistent)
        annoy_path: file path to save / load Annoy index
        map_path: file path to save / load the movie_id ↔ annoy_index mapping
        n_trees: number of trees when building the index
        metric: distance metric for Annoy ("angular", "euclidean", etc.)
        """
        self.embedding_dim = embedding_dim
        self.annoy_path = annoy_path
        self.map_path = map_path
        self.n_trees = n_trees
        self.metric = metric

        self.annoy_index = AnnoyIndex(self.embedding_dim, self.metric)
        # movie_id_to_idx maps movie_id → internal annoy index
        self.movie_id_to_idx: dict[int, int] = {}
        # reverse: internal annoy idx → movie_id
        self.idx_to_movie_id: dict[int, int] = {}

    def build_index(self, movies_df: pd.DataFrame,
                    max_genre: int, max_actor: int, max_keyword: int) -> None:
        """
        Build the Annoy index from a DataFrame containing movie metadata.

        movies_df must have columns:
          - "id" (movie_id)
          - "genres": list[int]
          - "actors": list[int]
          - "keywords": list[int]

        max_genre, max_actor, max_keyword define how to map features into vector space.
        """
        # Clear existing index & maps
        self.annoy_index = AnnoyIndex(self.embedding_dim, self.metric)
        self.movie_id_to_idx.clear()
        self.idx_to_movie_id.clear()

        for idx, row in movies_df.iterrows():
            m_id = row["id"]
            # Build feature vector (binary / presence)
            vec = np.zeros(self.embedding_dim, dtype=np.float32)
            # Fill genres
            for g in row.get("genres", []):
                if 0 <= g < max_genre:
                    vec[g] = 1.0
            # Fill actors
            base_act = max_genre
            for a in row.get("actors", []):
                if 0 <= a < max_actor:
                    vec[base_act + a] = 1.0
            # Fill keywords
            base_kw = max_genre + max_actor
            for k in row.get("keywords", []):
                if 0 <= k < max_keyword:
                    vec[base_kw + k] = 1.0

            # Add to index
            self.annoy_index.add_item(idx, vec)
            self.movie_id_to_idx[m_id] = idx
            self.idx_to_movie_id[idx] = m_id

        # Build the forest
        self.annoy_index.build(self.n_trees)

        # Save index and maps
        self.annoy_index.save(self.annoy_path)
        with open(self.map_path, "wb") as f:
            pickle.dump((self.movie_id_to_idx, self.idx_to_movie_id), f)

    def load_index(self) -> None:
        """
        Load Annoy index and mapping from disk.
        """
        if not os.path.exists(self.annoy_path) or not os.path.exists(self.map_path):
            raise FileNotFoundError("Annoy index or mapping file does not exist.")

        # Load map first
        with open(self.map_path, "rb") as f:
            self.movie_id_to_idx, self.idx_to_movie_id = pickle.load(f)

        # Load index
        self.annoy_index = AnnoyIndex(self.embedding_dim, self.metric)
        self.annoy_index.load(self.annoy_path)

    def get_candidates(self, movie_id: int, top_n: int = 10,
                       include_distances: bool = False) -> List[int]:
        """
        Given a movie_id, return the top_n closest movie IDs from the index.
        If movie_id is not in the index, returns empty list.
        """
        if movie_id not in self.movie_id_to_idx:
            return []

        idx = self.movie_id_to_idx[movie_id]
        if include_distances:
            neigh_idxs, dists = self.annoy_index.get_nns_by_item(idx, top_n, include_distances=True)
            return [(self.idx_to_movie_id[i], d) for i, d in zip(neigh_idxs, dists)]
        else:
            neigh_idxs = self.annoy_index.get_nns_by_item(idx, top_n, include_distances=False)
            return [self.idx_to_movie_id[i] for i in neigh_idxs]

# -------------------
# LightGBM Ranker
# -------------------
class CandidateRanker:
    def __init__(self, model_path="lgb_model_metadata.pkl"):
        self.model_path = model_path
        self.model = None

    def train(self, X: pd.DataFrame, y: pd.Series, train_df: pd.DataFrame) -> None:
        """
        Train LightGBM binary classifier for ranking.
        """
        group = train_df.groupby("user_id")["movie_id"].count().values
        train_data = lgb.Dataset(X, label=y, group=group)
        params = {
            "objective": "lambdarank",
            "metric": "ndcg",
            "ndcg_eval_at": [5, 10, 20],
            "learning_rate": 0.05,
            "num_leaves": 63,
            "min_data_in_leaf": 10,
            "verbose": -1,
            "label_gain": list(range(11)),  # ratings 0–10
        }

        print("Training LightGBM ranker...")
        print(X.shape)
        print(y.shape)
        self.model = lgb.train(params, train_data, num_boost_round=200)

        # Save model
        with open(self.model_path, "wb") as f:
            pickle.dump(self.model, f)

        print(f"✅ LightGBM ranker trained and saved to {self.model_path}")

    def load_model(self):
        if not os.path.exists(self.model_path):
            raise FileNotFoundError(f"{self.model_path} not found.")
        with open(self.model_path, "rb") as f:
            self.model = pickle.load(f)

    def score_candidates(self, X_candidates: pd.DataFrame) -> pd.Series:
        """
        Return a pandas Series of scores for candidates.
        """
        if self.model is None:
            raise ValueError("Model not loaded. Call load_model() first.")
        feature_cols = ["popularity", "vote_count", "vote_average"]
        preds = self.model.predict(X_candidates[feature_cols])
        return pd.Series(preds, index=X_candidates.index)