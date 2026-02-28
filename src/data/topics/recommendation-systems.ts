import type { Topic } from "@/types/module";

export const recommendationSystemsTopics: Topic[] = [
  {
    slug: "collaborative-filtering",
    title: "Collaborative Filtering",
    order: 1,
    relatedDemoSlug: "recommendation-system",
    sections: [
      {
        type: "explanation",
        title: "What is Collaborative Filtering?",
        content: `Collaborative filtering is the idea behind the phrase **"People who liked X also liked Y."** It's one of the oldest and most powerful recommendation techniques.

Here's the core insight: you don't need to understand *why* someone likes a movie. You just need to find people with similar tastes and recommend what they enjoyed.

There are two main flavors:

- **User-Based Collaborative Filtering** — Find users similar to you, then recommend what they liked that you haven't seen yet
- **Item-Based Collaborative Filtering** — Find items similar to what you already liked, based on how other users rated them

The magic is that the system never needs to "understand" the content. It purely relies on patterns of behavior across many users. If 1,000 people who loved The Dark Knight also loved Inception, and you loved The Dark Knight but haven't seen Inception — guess what the system recommends?`,
      },
      {
        type: "daily-example",
        title: "Netflix: \"Because You Watched...\"",
        content: `Every time you see **"Because you watched Breaking Bad"** on Netflix, collaborative filtering is at work.

Here's what happens behind the scenes:

1. **Netflix tracks** what millions of users watch, rate, and re-watch
2. **It finds your "taste twins"** — people who watched and enjoyed the same shows you did
3. **It looks at what your taste twins watched next** that you haven't seen
4. **It ranks those suggestions** and shows them as "Because you watched..."

Think of it like this: imagine you're at a bookstore and a stranger says, "I noticed we've read the same 10 books — here's one you might have missed." That stranger is essentially a collaborative filter!

The beauty is that Netflix doesn't need to know *what* Breaking Bad is about. It just knows that people who watched it also watched Better Call Saul, Narcos, and Ozark.`,
      },
      {
        type: "diagram",
        title: "User-Item Rating Matrix",
        content: "How collaborative filtering maps users to items through a rating matrix",
        metadata: {
          mermaidCode: `graph TD
    A["👤 User-Item Matrix"] --> B["Users as Rows"]
    A --> C["Items as Columns"]
    A --> D["Ratings as Values"]
    B --> E["👤 Alice: Rated 5 movies"]
    B --> F["👤 Bob: Rated 4 movies"]
    C --> G["🎬 Movie A, B, C, D, E"]
    D --> H["⭐ 1-5 star ratings"]
    E --> I["Find Similar Users<br/>(Cosine Similarity)"]
    F --> I
    I --> J["Recommend Unseen Items<br/>from Similar Users"]
    J --> K["🎯 Personalized<br/>Recommendations"]
    style A fill:#eff6ff,stroke:#3b82f6
    style I fill:#fefce8,stroke:#eab308
    style K fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Collaborative filtering builds a matrix of users and items, then finds patterns to fill in the blanks",
        },
      },
      {
        type: "code-example",
        title: "Simple Collaborative Filter in Python",
        content:
          "Here's a basic user-based collaborative filter using cosine similarity to find similar users and recommend movies:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# User-Item rating matrix (rows=users, cols=movies)\n# 0 means the user hasn't rated that movie yet\nratings = np.array([\n    [5, 4, 0, 0, 3],  # Alice\n    [4, 0, 0, 3, 3],  # Bob\n    [0, 0, 5, 4, 0],  # Carol\n    [0, 3, 4, 5, 0],  # Dave\n    [5, 4, 0, 0, 4],  # Eve\n])\n\nusers = [\"Alice\", \"Bob\", \"Carol\", \"Dave\", \"Eve\"]\nmovies = [\"Inception\", \"Dark Knight\", \"Notebook\", \"Titanic\", \"Interstellar\"]\n\n# Step 1: Compute similarity between all users\nuser_similarity = cosine_similarity(ratings)\nprint(\"User Similarity Matrix (cosine):\")\nfor i, user in enumerate(users):\n    print(f\"  {user}: {np.round(user_similarity[i], 2)}\")\n\n# Step 2: Recommend movies for Alice (user 0)\ntarget_user = 0\nprint(f\"\\nRecommending for {users[target_user]}...\")\n\n# Find movies Alice hasn't rated\nunrated = np.where(ratings[target_user] == 0)[0]\nprint(f\"Unrated movies: {[movies[i] for i in unrated]}\")\n\n# Step 3: Predict scores using weighted average of similar users\nfor movie_idx in unrated:\n    # Get ratings from users who rated this movie\n    rated_mask = ratings[:, movie_idx] > 0\n    if not rated_mask.any():\n        continue\n    sim_scores = user_similarity[target_user][rated_mask]\n    movie_ratings = ratings[rated_mask, movie_idx]\n    predicted = np.dot(sim_scores, movie_ratings) / (sim_scores.sum() + 1e-8)\n    print(f\"  {movies[movie_idx]}: predicted rating = {predicted:.2f}\")",
          filename: "collaborative_filter.py",
        },
      },
      {
        type: "exercise",
        title: "Build a Movie Recommender",
        content: "Apply collaborative filtering to recommend movies",
        metadata: {
          prompt:
            "Given a rating matrix for 4 users and 5 movies, write code to: (1) compute user similarity using cosine similarity, (2) find the most similar user to User A, and (3) recommend the top movie that User A hasn't seen but their most similar user rated highly.",
          hints: [
            "Use numpy arrays to represent the rating matrix where 0 = not rated",
            "cosine_similarity from sklearn gives you pairwise similarity scores",
            "To find unrated movies, look for 0 values in User A's row",
            "The most similar user is the one with the highest cosine similarity (excluding self)",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# Rating matrix: rows = users, cols = movies\nratings = np.array([\n    [5, 3, 0, 4, 0],  # User A\n    [4, 0, 5, 4, 3],  # User B\n    [0, 3, 4, 0, 5],  # User C\n    [5, 4, 0, 5, 0],  # User D\n])\nmovies = [\"Inception\", \"Matrix\", \"Titanic\", \"Interstellar\", \"Notebook\"]\n\n# Step 1: Compute similarity\nsimilarity = cosine_similarity(ratings)\nprint(\"Similarity matrix:\")\nprint(np.round(similarity, 2))\n\n# Step 2: Find most similar user to User A (index 0)\nsim_to_a = similarity[0]\nsim_to_a[0] = -1  # Exclude self\nmost_similar = np.argmax(sim_to_a)\nprint(f\"\\nMost similar to User A: User {'ABCD'[most_similar]}\")\nprint(f\"Similarity score: {sim_to_a[most_similar]:.2f}\")\n\n# Step 3: Recommend top unrated movie\nunrated = np.where(ratings[0] == 0)[0]\nbest_movie = None\nbest_score = -1\nfor idx in unrated:\n    score = ratings[most_similar][idx]\n    if score > best_score:\n        best_score = score\n        best_movie = movies[idx]\n\nprint(f\"Recommendation: {best_movie} (rating {best_score} by similar user)\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Amazon: \"Customers Who Bought This Also Bought\"",
        content: `**Amazon** pioneered item-based collaborative filtering and it drives a massive portion of their revenue:

- **35% of Amazon's revenue** comes from its recommendation engine
- **Item-based approach** — Instead of finding similar users, Amazon finds similar products based on purchase patterns
- **Real-time updates** — Your recommendations change the moment you buy, browse, or add to cart
- **Scale** — The system processes billions of transactions across 300+ million customers

How it works at Amazon's scale:

1. Millions of customers buy products every day
2. Amazon builds an item-item similarity matrix: "Product A is frequently bought with Product B"
3. When you view Product A, it instantly shows related products
4. The more people shop, the smarter the recommendations get

This is why Amazon feels like it "knows" you — it's learned from millions of people with similar shopping patterns.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "recsys-collab-q1",
          question:
            "What is the main idea behind collaborative filtering?",
          options: [
            {
              id: "a",
              text: "Analyzing the content of items to find similar ones",
            },
            {
              id: "b",
              text: "Using behavior patterns of similar users to make recommendations",
            },
            {
              id: "c",
              text: "Asking users directly what they want",
            },
            {
              id: "d",
              text: "Randomly suggesting popular items",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Collaborative filtering relies on the collective behavior of many users. It finds people with similar tastes and recommends what those similar users enjoyed. It never needs to understand the content itself.",
        },
        {
          id: "recsys-collab-q2",
          question:
            "In a user-item rating matrix, what does a value of 0 typically represent?",
          options: [
            { id: "a", text: "The user hated the item" },
            {
              id: "b",
              text: "The user hasn't interacted with or rated the item",
            },
            { id: "c", text: "The item doesn't exist" },
            { id: "d", text: "The user gave a neutral rating" },
          ],
          correctOptionId: "b",
          explanation:
            "In collaborative filtering, 0 typically means 'missing data' — the user simply hasn't rated or interacted with that item yet. The goal of the algorithm is to predict what rating they would give.",
        },
        {
          id: "recsys-collab-q3",
          question:
            "What is the 'cold start' problem in collaborative filtering?",
          options: [
            {
              id: "a",
              text: "The system is slow to start up on cold servers",
            },
            {
              id: "b",
              text: "New users or items have no interaction history, so the system can't make recommendations for them",
            },
            {
              id: "c",
              text: "Users are cold to the idea of sharing their data",
            },
            {
              id: "d",
              text: "The algorithm freezes when there's too much data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "The cold start problem occurs when a new user joins (no ratings yet) or a new item is added (no one has rated it). Without interaction history, collaborative filtering has nothing to work with — it's one of the technique's biggest limitations.",
        },
      ],
    },
  },
  {
    slug: "content-based-filtering",
    title: "Content-Based Filtering",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "What is Content-Based Filtering?",
        content: `Content-based filtering recommends items based on **what the item actually is**, not what other people thought about it. It looks at the features and attributes of items you've liked and finds similar ones.

Think of it this way:
- **Collaborative filtering** says: "People like you enjoyed this"
- **Content-based filtering** says: "This item is similar to things you've enjoyed"

For example, if you liked a pop song with female vocals, 120 BPM, and major key, the system finds other songs with those same features — regardless of whether anyone else listened to them.

Key concepts:

- **Feature Extraction** — Turning items into numerical descriptions (e.g., a movie becomes [genre: action, length: 120min, director: Nolan])
- **User Profile** — A mathematical summary of what features you tend to like
- **Similarity Matching** — Comparing item features to your profile using distance metrics
- **TF-IDF** — A technique to understand which words or features are most important for describing an item

The biggest advantage? Content-based filtering works even for brand-new items that nobody has rated yet — solving the cold start problem!`,
      },
      {
        type: "daily-example",
        title: "Spotify Discover Weekly: Your Personal DJ",
        content: `Every Monday, Spotify creates a **Discover Weekly** playlist just for you. Content-based filtering plays a huge role in how it works.

Spotify analyzes the **audio features** of songs you listen to:

- **Tempo** — Do you prefer fast or slow songs?
- **Energy** — Chill vibes or high-energy bangers?
- **Acousticness** — Acoustic guitar or electronic synths?
- **Valence** — Happy-sounding or melancholic?
- **Danceability** — Made for the dance floor or a quiet evening?

Then it searches through 100+ million tracks for songs that **match your taste profile** but you've never heard before.

It's like having a friend who knows your music taste perfectly and says: "You love upbeat indie songs with acoustic guitar — here's a new artist you've never heard of who makes exactly that kind of music."

This is content-based filtering in action: the system understands what *features* you like, then finds items with matching features.`,
      },
      {
        type: "diagram",
        title: "Content-Based Filtering Pipeline",
        content: "How content features are matched to user preferences",
        metadata: {
          mermaidCode: `graph TD
    A["🎬 Item Library"] --> B["Feature Extraction"]
    B --> C["Item Profiles<br/>(genre, tags, attributes)"]
    D["👤 User History"] --> E["Build User Profile"]
    E --> F["User Taste Profile<br/>(preferred features)"]
    C --> G["Similarity Matching<br/>(Cosine Similarity / TF-IDF)"]
    F --> G
    G --> H["Ranked Recommendations"]
    H --> I["🎯 Show to User"]
    style A fill:#eff6ff,stroke:#3b82f6
    style D fill:#fefce8,stroke:#eab308
    style G fill:#fdf2f8,stroke:#ec4899
    style I fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Content-based filtering extracts item features and matches them against the user's taste profile",
        },
      },
      {
        type: "code-example",
        title: "TF-IDF Content Recommender",
        content:
          "Let's build a content-based recommender that suggests articles based on their text content using TF-IDF (Term Frequency-Inverse Document Frequency):",
        metadata: {
          language: "python",
          code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\nimport numpy as np\n\n# Our article database with descriptions\narticles = {\n    \"AI in Healthcare\": \"machine learning diagnosis medical imaging patient treatment neural networks\",\n    \"Self-Driving Cars\": \"autonomous vehicles computer vision sensor lidar navigation road detection\",\n    \"Chatbot Revolution\": \"natural language processing conversational AI chatbot text generation transformer\",\n    \"Robot Surgery\": \"robotic surgery medical precision AI-assisted operation patient healthcare\",\n    \"Image Recognition\": \"computer vision image classification deep learning convolutional neural network object detection\",\n    \"Voice Assistants\": \"speech recognition natural language understanding voice AI conversational interface\",\n    \"Drug Discovery\": \"machine learning molecular biology drug design pharmaceutical AI protein folding\",\n}\n\ntitles = list(articles.keys())\ndescriptions = list(articles.values())\n\n# Step 1: Convert text to TF-IDF vectors\nvectorizer = TfidfVectorizer()\ntfidf_matrix = vectorizer.fit_transform(descriptions)\nprint(f\"TF-IDF Matrix shape: {tfidf_matrix.shape}\")\nprint(f\"Features (words): {len(vectorizer.get_feature_names_out())}\")\n\n# Step 2: Compute similarity between all articles\nsimilarity = cosine_similarity(tfidf_matrix)\n\n# Step 3: Recommend articles similar to one you liked\ndef recommend(title, top_n=3):\n    idx = titles.index(title)\n    sim_scores = list(enumerate(similarity[idx]))\n    sim_scores.sort(key=lambda x: x[1], reverse=True)\n    print(f\"\\nBecause you liked '{title}':\")\n    for i, score in sim_scores[1:top_n+1]:\n        print(f\"  -> {titles[i]} (similarity: {score:.2f})\")\n\nrecommend(\"AI in Healthcare\")\nrecommend(\"Self-Driving Cars\")\nrecommend(\"Chatbot Revolution\")",
          filename: "content_based_recommender.py",
        },
      },
      {
        type: "exercise",
        title: "Build an Article Recommender",
        content: "Create a content-based article recommender",
        metadata: {
          prompt:
            "Build a content-based recommender for a blog with 5 articles. Each article has a title and description. Use TF-IDF to vectorize the descriptions, compute cosine similarity, and write a function that takes an article title and returns the top 2 most similar articles.",
          hints: [
            "Use TfidfVectorizer from sklearn to convert text to numerical features",
            "cosine_similarity gives you a similarity score between 0 and 1",
            "Sort similarity scores in descending order and skip the first result (it's the article itself with similarity 1.0)",
            "Create at least 5 articles with overlapping topics so the similarity is meaningful",
          ],
          sampleSolution: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# Article database\narticles = [\n    {\"title\": \"Python for Beginners\", \"desc\": \"learn python programming basics variables loops functions\"},\n    {\"title\": \"Web Dev with JS\", \"desc\": \"javascript web development frontend react components\"},\n    {\"title\": \"Data Science 101\", \"desc\": \"python data analysis pandas numpy statistics visualization\"},\n    {\"title\": \"React Tutorial\", \"desc\": \"react javascript components state hooks frontend web app\"},\n    {\"title\": \"ML with Python\", \"desc\": \"python machine learning scikit-learn models training data\"},\n]\n\ntitles = [a[\"title\"] for a in articles]\ndescriptions = [a[\"desc\"] for a in articles]\n\n# Vectorize and compute similarity\nvectorizer = TfidfVectorizer()\ntfidf = vectorizer.fit_transform(descriptions)\nsimilarity = cosine_similarity(tfidf)\n\ndef recommend(title, top_n=2):\n    idx = titles.index(title)\n    scores = list(enumerate(similarity[idx]))\n    scores.sort(key=lambda x: x[1], reverse=True)\n    print(f\"Similar to '{title}':\")\n    for i, score in scores[1:top_n+1]:\n        print(f\"  {titles[i]} (score: {score:.2f})\")\n\nrecommend(\"Python for Beginners\")\nrecommend(\"Web Dev with JS\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "YouTube: Recommending Videos You'll Love",
        content: `**YouTube** uses content-based filtering as a key component of its recommendation system that serves over 1 billion hours of video per day:

- **Video Features** — YouTube analyzes titles, descriptions, tags, thumbnails, video content (using computer vision), audio, and even auto-generated captions
- **Watch History Profile** — Your viewing history builds a detailed taste profile: you like 10-minute tech tutorials, coding content, and electronic music
- **Deep Learning Enhancement** — YouTube uses deep neural networks to learn complex content features beyond simple text matching
- **Real-Time Adaptation** — Watch a cooking video once? Your recommendations shift immediately because the content features don't match your usual profile

The content-based approach helps YouTube solve a critical challenge: recommending **brand-new videos** that have zero views and zero ratings. Since it can analyze the video's features directly, it doesn't need anyone else to have watched it first.

This is why small creators can sometimes go viral — if their content features match what many users' taste profiles are looking for, the algorithm can surface it immediately.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "recsys-content-q1",
          question:
            "How does content-based filtering differ from collaborative filtering?",
          options: [
            {
              id: "a",
              text: "Content-based uses item features, while collaborative uses user behavior patterns",
            },
            {
              id: "b",
              text: "Content-based is always better than collaborative",
            },
            {
              id: "c",
              text: "There is no difference, they are the same technique",
            },
            {
              id: "d",
              text: "Content-based requires more users to work",
            },
          ],
          correctOptionId: "a",
          explanation:
            "Content-based filtering analyzes the features of items (genre, keywords, attributes) to find similar items. Collaborative filtering ignores item features entirely and relies on patterns from many users' behaviors.",
        },
        {
          id: "recsys-content-q2",
          question: "What does TF-IDF measure?",
          options: [
            { id: "a", text: "How fast a document can be read" },
            {
              id: "b",
              text: "How important a word is to a document relative to a collection of documents",
            },
            {
              id: "c",
              text: "The total number of words in a document",
            },
            {
              id: "d",
              text: "How many users liked a document",
            },
          ],
          correctOptionId: "b",
          explanation:
            "TF-IDF (Term Frequency-Inverse Document Frequency) measures how important a word is to a specific document. Words that appear frequently in one document but rarely in others get high scores — they are distinctive features of that document.",
        },
        {
          id: "recsys-content-q3",
          question:
            "What advantage does content-based filtering have over collaborative filtering?",
          options: [
            {
              id: "a",
              text: "It provides more diverse recommendations",
            },
            {
              id: "b",
              text: "It can recommend brand-new items with no ratings (solves cold start for items)",
            },
            {
              id: "c",
              text: "It requires less computational power",
            },
            {
              id: "d",
              text: "It works better with millions of users",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Content-based filtering can recommend new items immediately because it looks at item features, not ratings. A new movie can be recommended based on its genre, actors, and description — even before anyone has watched it. This solves the item cold start problem.",
        },
      ],
    },
  },
  {
    slug: "hybrid-systems",
    title: "Hybrid Recommendation Systems",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "What Are Hybrid Recommendation Systems?",
        content: `A hybrid recommendation system combines **multiple recommendation strategies** — typically collaborative filtering and content-based filtering — to get the best of both worlds.

Why combine them? Each approach has weaknesses:

| Approach | Strength | Weakness |
|----------|----------|----------|
| Collaborative | Great at finding surprising recommendations | Fails for new users/items (cold start) |
| Content-Based | Works for new items, no cold start | Tends to recommend very similar items (filter bubble) |
| **Hybrid** | **Handles cold start AND provides diverse recommendations** | **More complex to build** |

Common hybrid strategies:

- **Weighted** — Combine scores from both systems (e.g., 60% collaborative + 40% content-based)
- **Switching** — Use content-based for new users, switch to collaborative once you have enough data
- **Feature Augmentation** — Use content-based features as input to collaborative filtering
- **Cascade** — One system generates candidates, the other re-ranks them

Most real-world recommendation systems are hybrid. Netflix, Spotify, Amazon, and TikTok all combine multiple approaches to deliver their recommendations.`,
      },
      {
        type: "daily-example",
        title: "How TikTok's For You Page Works",
        content: `TikTok's **For You Page (FYP)** is one of the most powerful hybrid recommendation systems ever built. It's the reason people say "TikTok knows me better than I know myself."

Here's how it combines multiple approaches:

**Content-Based Signals:**
- Video content analysis (what's visually in the video)
- Audio analysis (song, speech, sound effects)
- Text on screen, captions, and hashtags
- Video length and format

**Collaborative Signals:**
- Users similar to you liked this video
- People who watched video A also watched video B
- Community engagement patterns (likes, shares, comments)

**Behavioral Signals (unique to TikTok):**
- How long you watched (even 0.5 seconds of extra watch time matters!)
- Did you rewatch it?
- Did you share it with friends?
- Did you visit the creator's profile after?

TikTok blends ALL of these signals in a deep learning model that updates in **real time**. Watch one cat video a little longer than usual? The algorithm notices and starts testing more pet content in your feed.

This hybrid approach is why TikTok can hook new users within minutes — it uses content features first (cold start solution), then rapidly adapts using collaborative and behavioral signals.`,
      },
      {
        type: "diagram",
        title: "Hybrid Recommendation Architecture",
        content: "How collaborative and content-based signals combine in a hybrid system",
        metadata: {
          mermaidCode: `graph TD
    A["👤 User Activity"] --> B["Collaborative Filtering<br/>Engine"]
    A --> C["Content-Based<br/>Engine"]
    D["📦 Item Catalog"] --> C
    D --> E["Feature Extraction"]
    E --> C
    B --> F["Score: 0.85"]
    C --> G["Score: 0.72"]
    F --> H["🔀 Hybrid Combiner<br/>(Weighted / Switching / Cascade)"]
    G --> H
    H --> I["Final Ranked List"]
    I --> J["🎯 Top Recommendations"]
    K["📊 Feedback Loop"] --> A
    J --> K
    style A fill:#eff6ff,stroke:#3b82f6
    style H fill:#fefce8,stroke:#eab308
    style J fill:#f0fdf4,stroke:#22c55e
    style K fill:#fdf2f8,stroke:#ec4899`,
          caption:
            "A hybrid system combines scores from collaborative and content-based engines, then uses feedback to continuously improve",
        },
      },
      {
        type: "code-example",
        title: "Building a Hybrid Recommender",
        content:
          "Let's build a weighted hybrid that combines collaborative filtering scores with content-based scores:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\n# === DATA ===\nmovies = [\"Inception\", \"Dark Knight\", \"Notebook\", \"Titanic\", \"Interstellar\"]\ndescriptions = [\n    \"sci-fi thriller mind-bending dreams action Nolan\",\n    \"superhero action dark crime thriller Nolan batman\",\n    \"romance love story drama emotional notebook letters\",\n    \"romance drama ship ocean love tragedy historical\",\n    \"sci-fi space exploration time gravity Nolan epic\",\n]\n\n# User-Item rating matrix (0 = not rated)\nratings = np.array([\n    [5, 5, 0, 0, 0],  # User 0: loves action, hasn't seen romance/sci-fi\n    [0, 0, 5, 4, 0],  # User 1: loves romance\n    [4, 3, 0, 0, 5],  # User 2: likes sci-fi/action\n])\n\n# === CONTENT-BASED SCORES ===\nvectorizer = TfidfVectorizer()\ntfidf = vectorizer.fit_transform(descriptions)\ncontent_sim = cosine_similarity(tfidf)\n\ndef content_score(user_idx, movie_idx):\n    \"\"\"Score based on similarity to movies the user rated highly.\"\"\"\n    rated = np.where(ratings[user_idx] > 0)[0]\n    if len(rated) == 0:\n        return 0.0\n    sims = [content_sim[movie_idx][r] * ratings[user_idx][r] for r in rated]\n    return np.mean(sims)\n\n# === COLLABORATIVE SCORES ===\nuser_sim = cosine_similarity(ratings)\n\ndef collab_score(user_idx, movie_idx):\n    \"\"\"Score based on similar users' ratings.\"\"\"\n    scores = []\n    for other in range(len(ratings)):\n        if other != user_idx and ratings[other][movie_idx] > 0:\n            scores.append(user_sim[user_idx][other] * ratings[other][movie_idx])\n    return np.mean(scores) if scores else 0.0\n\n# === HYBRID COMBINATION ===\ndef hybrid_recommend(user_idx, alpha=0.6):\n    \"\"\"Weighted hybrid: alpha * collaborative + (1-alpha) * content-based.\"\"\"\n    unrated = np.where(ratings[user_idx] == 0)[0]\n    predictions = []\n    for m in unrated:\n        cs = collab_score(user_idx, m)\n        cb = content_score(user_idx, m)\n        hybrid = alpha * cs + (1 - alpha) * cb\n        predictions.append((movies[m], hybrid, cs, cb))\n    predictions.sort(key=lambda x: x[1], reverse=True)\n    print(f\"\\nHybrid recommendations for User {user_idx}:\")\n    print(f\"  {'Movie':<15} {'Hybrid':>7} {'Collab':>7} {'Content':>8}\")\n    for name, h, c, cb in predictions:\n        print(f\"  {name:<15} {h:>7.2f} {c:>7.2f} {cb:>8.2f}\")\n\nhybrid_recommend(0)  # Action lover\nhybrid_recommend(1)  # Romance lover",
          filename: "hybrid_recommender.py",
        },
      },
      {
        type: "exercise",
        title: "Design a Hybrid System",
        content: "Combine collaborative and content-based approaches",
        metadata: {
          prompt:
            "Design and implement a switching hybrid recommender: (1) If a user has rated fewer than 3 items, use content-based filtering (because we don't have enough data for collaborative). (2) If a user has rated 3 or more items, use collaborative filtering. (3) Test it with a new user who has only rated 1 movie and an existing user who has rated 4 movies.",
          hints: [
            "Create a function that checks how many non-zero ratings a user has",
            "If count < 3, call your content-based recommendation function",
            "If count >= 3, call your collaborative filtering function",
            "This switching strategy solves the cold start problem elegantly",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nmovies = [\"Inception\", \"Batman\", \"Notebook\", \"Titanic\", \"Interstellar\"]\ndescriptions = [\n    \"sci-fi action dreams thriller\",\n    \"superhero action dark crime\",\n    \"romance love drama emotional\",\n    \"romance drama ocean historical\",\n    \"sci-fi space exploration epic\",\n]\n\nratings = np.array([\n    [5, 4, 0, 0, 5],  # Experienced user (3 ratings)\n    [5, 0, 0, 0, 0],  # New user (1 rating)\n])\n\n# Content similarity\nvectorizer = TfidfVectorizer()\ntfidf = vectorizer.fit_transform(descriptions)\ncontent_sim = cosine_similarity(tfidf)\nuser_sim = cosine_similarity(ratings)\n\ndef content_recommend(user_idx):\n    rated = np.where(ratings[user_idx] > 0)[0]\n    unrated = np.where(ratings[user_idx] == 0)[0]\n    scores = []\n    for m in unrated:\n        s = np.mean([content_sim[m][r] * ratings[user_idx][r] for r in rated])\n        scores.append((movies[m], s))\n    scores.sort(key=lambda x: x[1], reverse=True)\n    return scores\n\ndef collab_recommend(user_idx):\n    unrated = np.where(ratings[user_idx] == 0)[0]\n    scores = []\n    for m in unrated:\n        s = sum(user_sim[user_idx][o] * ratings[o][m]\n                for o in range(len(ratings)) if o != user_idx and ratings[o][m] > 0)\n        scores.append((movies[m], s))\n    scores.sort(key=lambda x: x[1], reverse=True)\n    return scores\n\ndef switching_hybrid(user_idx):\n    num_rated = np.count_nonzero(ratings[user_idx])\n    if num_rated < 3:\n        print(f\"User {user_idx}: {num_rated} ratings -> Using CONTENT-BASED\")\n        return content_recommend(user_idx)\n    else:\n        print(f\"User {user_idx}: {num_rated} ratings -> Using COLLABORATIVE\")\n        return collab_recommend(user_idx)\n\nfor uid in range(2):\n    recs = switching_hybrid(uid)\n    for movie, score in recs:\n        print(f\"  {movie}: {score:.2f}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Netflix: The Gold Standard of Hybrid Recommendations",
        content: `**Netflix** runs one of the most sophisticated hybrid recommendation engines in the world, and it's estimated to save them **$1 billion per year** by reducing churn.

Netflix combines multiple systems:

- **Collaborative Filtering** — "Users with similar watch histories also enjoyed..."
- **Content-Based Filtering** — Analyzing genre, actors, directors, mood, pacing, and even color palettes of scenes
- **Contextual Signals** — Time of day (light comedies at night, documentaries on weekends), device type (phone vs TV), and even which profile is watching
- **Deep Learning Ranker** — A neural network that takes all signals and produces a final ranking

The Netflix architecture works in stages:

1. **Candidate Generation** — Multiple models each suggest hundreds of titles
2. **Scoring** — Each candidate is scored by several algorithms
3. **Re-Ranking** — A hybrid model combines all scores, balancing relevance, diversity, and freshness
4. **Row Generation** — Netflix creates themed rows ("Because you watched...", "Trending Now") using different algorithm weights

Fun fact: even the **artwork** you see for each movie is personalized! If you watch a lot of comedies, Netflix might show you a funny scene from a drama to make it more appealing to you. This is content-based personalization at the visual level.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "recsys-hybrid-q1",
          question:
            "Why are hybrid systems better than using a single recommendation approach?",
          options: [
            { id: "a", text: "They are simpler to build" },
            {
              id: "b",
              text: "They compensate for the weaknesses of individual approaches (e.g., cold start, filter bubbles)",
            },
            {
              id: "c",
              text: "They require less data to work",
            },
            {
              id: "d",
              text: "They don't need any user data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Hybrid systems shine because they cover each other's blind spots. Content-based handles new items (where collaborative fails), while collaborative provides serendipitous discovery (where content-based creates filter bubbles). Together, they deliver more accurate and diverse recommendations.",
        },
        {
          id: "recsys-hybrid-q2",
          question:
            "In a weighted hybrid system with alpha=0.7, what does that mean?",
          options: [
            {
              id: "a",
              text: "70% of the final score comes from one approach and 30% from the other",
            },
            {
              id: "b",
              text: "Only 70% of users will see recommendations",
            },
            {
              id: "c",
              text: "The system is 70% accurate",
            },
            {
              id: "d",
              text: "70% of items are filtered out",
            },
          ],
          correctOptionId: "a",
          explanation:
            "In a weighted hybrid, alpha controls the blend. With alpha=0.7, the final prediction is 70% from one model (e.g., collaborative) and 30% from the other (e.g., content-based). This weight can be tuned based on what works best for your data.",
        },
        {
          id: "recsys-hybrid-q3",
          question:
            "What is the 'switching' hybrid strategy?",
          options: [
            {
              id: "a",
              text: "Randomly switching between algorithms every hour",
            },
            {
              id: "b",
              text: "Choosing which algorithm to use based on the situation (e.g., new user vs experienced user)",
            },
            {
              id: "c",
              text: "Switching the recommendation system off during low traffic",
            },
            {
              id: "d",
              text: "Letting users manually switch between recommendation types",
            },
          ],
          correctOptionId: "b",
          explanation:
            "A switching hybrid uses different algorithms based on context. For example, use content-based filtering for new users (no history yet) and switch to collaborative filtering once enough interaction data exists. This elegantly solves the cold start problem.",
        },
      ],
    },
  },
];
