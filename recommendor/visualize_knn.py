from annoy import AnnoyIndex
import numpy as np
from sklearn.manifold import TSNE
import matplotlib.pyplot as plt

f = 3013  # vector dimension used when creating the index
t = AnnoyIndex(f, 'angular')  
t.load('annoy_metadata.ann')  # load index


# number of trees, nearest neighbors
print(t.get_n_items())  
print(t.get_nns_by_item(0, 10))  # 10 nearest neighbors of item 0

# extract all vectors
vectors = np.array([t.get_item_vector(i) for i in range(t.get_n_items())])

# 2D embedding
X_embedded = TSNE(n_components=2).fit_transform(vectors)

plt.scatter(X_embedded[:,0], X_embedded[:,1])
plt.show()