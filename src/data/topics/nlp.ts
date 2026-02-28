import type { Topic } from "@/types/module";

export const nlpTopics: Topic[] = [
  {
    slug: "text-preprocessing",
    title: "Text Preprocessing",
    order: 1,
    sections: [
      {
        type: "explanation",
        title: "Tokenization, Stemming & Lemmatization",
        content: `Before any AI model can understand text, we need to break it down into pieces the computer can work with. This is called **text preprocessing**, and it has three essential steps:

**1. Tokenization — Splitting Text into Pieces**
Tokenization is like cutting a sentence into individual words (or sometimes sub-words). The sentence "I love machine learning" becomes four tokens: ["I", "love", "machine", "learning"]. Some tokenizers go further and split "learning" into ["learn", "ing"].

**2. Stemming — Chopping Words to Their Root**
Stemming crudely removes word endings to reduce words to a common base form. For example:
- "running", "runs", "ran" all become **"run"**
- "happily", "happiness" become **"happi"** (not always a real word!)

Stemming is fast but imprecise — it just chops off endings using rules.

**3. Lemmatization — Finding the True Dictionary Form**
Lemmatization is the smarter sibling of stemming. It uses a dictionary and understanding of grammar to find the actual root word:
- "running" becomes **"run"** (a real word!)
- "better" becomes **"good"** (understands irregular forms)
- "mice" becomes **"mouse"**

**Why does this matter?** Without preprocessing, a model would treat "Run", "running", and "runs" as completely different words. Preprocessing helps the model understand they all relate to the same concept, dramatically reducing the vocabulary the model needs to learn.`,
      },
      {
        type: "daily-example",
        title: "How Google Understands Your Search Query",
        content: `Every time you type a search into Google, text preprocessing happens behind the scenes in milliseconds:

1. **You type:** "What are the best running shoes for beginners?"
2. **Tokenization:** Google splits this into ["What", "are", "the", "best", "running", "shoes", "for", "beginners"]
3. **Stop word removal:** Common words like "what", "are", "the", "for" are filtered out, leaving ["best", "running", "shoes", "beginners"]
4. **Lemmatization:** "running" becomes "run", "beginners" becomes "beginner" — giving ["best", "run", "shoes", "beginner"]
5. **Google matches** these processed tokens against billions of preprocessed web pages

This is why searching "running shoes" and "run shoe" give you very similar results — both get preprocessed to the same core tokens! Google also handles typos ("runnign shoes"), slang, and synonyms, all through preprocessing pipelines.

The same process happens in email spam filters, chatbots, and voice assistants. Siri doesn't hear your raw audio — it first converts speech to text, then preprocesses that text before understanding your request.`,
      },
      {
        type: "diagram",
        title: "Text Processing Pipeline",
        content: "How raw text gets transformed into model-ready input",
        metadata: {
          mermaidCode: `graph TD
    A["📝 Raw Text<br/>'The cats are running quickly!'"] --> B["🔤 Tokenization<br/>Split into words"]
    B --> C["🧹 Stop Word Removal<br/>Remove 'the', 'are'"]
    C --> D["⬇️ Lowercasing<br/>THE → the"]
    D --> E{"Choose Method"}
    E -->|Fast & Simple| F["✂️ Stemming<br/>running → run<br/>quickly → quick"]
    E -->|Accurate| G["📖 Lemmatization<br/>cats → cat<br/>running → run"]
    F --> H["📊 Clean Tokens<br/>Ready for Model"]
    G --> H
    style A fill:#fef2f2,stroke:#ef4444
    style B fill:#fefce8,stroke:#eab308
    style C fill:#f0fdf4,stroke:#22c55e
    style D fill:#eff6ff,stroke:#3b82f6
    style H fill:#f5f3ff,stroke:#8b5cf6`,
          caption:
            "Text preprocessing transforms messy human language into clean tokens that AI models can understand",
        },
      },
      {
        type: "code-example",
        title: "Text Preprocessing with NLTK & spaCy",
        content:
          "Let's build a complete text preprocessing pipeline using two popular Python NLP libraries:",
        metadata: {
          language: "python",
          code: "import nltk\nfrom nltk.tokenize import word_tokenize\nfrom nltk.corpus import stopwords\nfrom nltk.stem import PorterStemmer, WordNetLemmatizer\nimport spacy\n\n# Download required NLTK data (run once)\nnltk.download('punkt')\nnltk.download('stopwords')\nnltk.download('wordnet')\n\n# --- NLTK Approach ---\ntext = \"The cats are running quickly through the beautiful gardens!\"\nprint(\"Original:\", text)\n\n# Step 1: Tokenization\ntokens = word_tokenize(text)\nprint(\"Tokens:\", tokens)\n# Output: ['The', 'cats', 'are', 'running', 'quickly', 'through', 'the', 'beautiful', 'gardens', '!']\n\n# Step 2: Lowercasing & removing punctuation\ntokens = [t.lower() for t in tokens if t.isalpha()]\nprint(\"Cleaned:\", tokens)\n# Output: ['the', 'cats', 'are', 'running', 'quickly', 'through', 'the', 'beautiful', 'gardens']\n\n# Step 3: Stop word removal\nstop_words = set(stopwords.words('english'))\nfiltered = [t for t in tokens if t not in stop_words]\nprint(\"No stop words:\", filtered)\n# Output: ['cats', 'running', 'quickly', 'beautiful', 'gardens']\n\n# Step 4a: Stemming (fast, but crude)\nstemmer = PorterStemmer()\nstemmed = [stemmer.stem(t) for t in filtered]\nprint(\"Stemmed:\", stemmed)\n# Output: ['cat', 'run', 'quickli', 'beauti', 'garden']\n\n# Step 4b: Lemmatization (smarter, real words)\nlemmatizer = WordNetLemmatizer()\nlemmatized = [lemmatizer.lemmatize(t) for t in filtered]\nprint(\"Lemmatized:\", lemmatized)\n# Output: ['cat', 'running', 'quickly', 'beautiful', 'garden']\n\n# --- spaCy Approach (does everything at once!) ---\nnlp = spacy.load('en_core_web_sm')\ndoc = nlp(text)\n\nprint(\"\\n--- spaCy All-in-One ---\")\nfor token in doc:\n    if not token.is_stop and not token.is_punct:\n        print(f\"  {token.text:12} -> Lemma: {token.lemma_:12} POS: {token.pos_}\")\n# spaCy gives you lemma, part-of-speech, and more in one pass!",
          filename: "text_preprocessing.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Clean a Messy Text Dataset",
        content: "Build a preprocessing function for real-world text",
        metadata: {
          prompt:
            "You have a list of messy product reviews. Write a function `clean_reviews(reviews)` that takes a list of raw review strings and returns a list of cleaned token lists. Your function should: (1) lowercase all text, (2) remove punctuation and numbers, (3) tokenize into words, (4) remove stop words, (5) lemmatize each token. Test it on these reviews: [\"AMAZING product!!! Best I've EVER used!!!\", \"terrible... broke after 2 days :(\", \"It's okay, nothing special. Works as described.\"]",
          hints: [
            "Use nltk.word_tokenize() for tokenization",
            "Use str.isalpha() to filter out punctuation and numbers",
            "Create a set of stop words for O(1) lookup: stop_words = set(stopwords.words('english'))",
            "WordNetLemmatizer().lemmatize(word) returns the dictionary form",
          ],
          sampleSolution: "import nltk\nfrom nltk.tokenize import word_tokenize\nfrom nltk.corpus import stopwords\nfrom nltk.stem import WordNetLemmatizer\n\nnltk.download('punkt')\nnltk.download('stopwords')\nnltk.download('wordnet')\n\ndef clean_reviews(reviews):\n    stop_words = set(stopwords.words('english'))\n    lemmatizer = WordNetLemmatizer()\n    cleaned = []\n\n    for review in reviews:\n        # Tokenize and lowercase\n        tokens = word_tokenize(review.lower())\n        # Remove punctuation and numbers\n        tokens = [t for t in tokens if t.isalpha()]\n        # Remove stop words\n        tokens = [t for t in tokens if t not in stop_words]\n        # Lemmatize\n        tokens = [lemmatizer.lemmatize(t) for t in tokens]\n        cleaned.append(tokens)\n\n    return cleaned\n\n# Test it\nreviews = [\n    \"AMAZING product!!! Best I've EVER used!!!\",\n    \"terrible... broke after 2 days :(\",\n    \"It's okay, nothing special. Works as described.\"\n]\n\nresult = clean_reviews(reviews)\nfor original, clean in zip(reviews, result):\n    print(f\"Original: {original}\")\n    print(f\"Cleaned:  {clean}\\n\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Twitter Sentiment Analysis Pipeline",
        content: `**Twitter (X)** processes over 500 million tweets per day, and text preprocessing is the critical first step in their NLP pipeline:

**The Challenge:** Tweets are the messiest text data imaginable — full of slang ("gonna", "wanna"), hashtags (#AI), @mentions, emojis, URLs, typos, and abbreviations ("tbh", "imo").

**Twitter's Preprocessing Pipeline:**
- **URL removal** — Strip all links (they don't carry sentiment)
- **@mention handling** — Replace @usernames with a generic token
- **Hashtag processing** — Split #MachineLearning into "Machine" + "Learning"
- **Emoji translation** — Convert emojis to text sentiment signals
- **Slang normalization** — "gonna" becomes "going to", "u" becomes "you"
- **Tokenization & lemmatization** — Standard NLP preprocessing

**Real Impact:** This pipeline feeds into Twitter's trending topics algorithm, content moderation (detecting hate speech), and the ad targeting system that shows you relevant promoted tweets. Without robust preprocessing, a tweet like "This movie is 🔥🔥🔥 ngl" would be incomprehensible to a sentiment model. After preprocessing, it becomes ["movie", "fire", "not going to lie"] — clearly positive sentiment!

Companies like Brandwatch and Sprout Social build entire businesses on tweet preprocessing for brand monitoring.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "nlp-preprocess-q1",
          question:
            "What is the main difference between stemming and lemmatization?",
          options: [
            {
              id: "a",
              text: "Stemming is more accurate than lemmatization",
            },
            {
              id: "b",
              text: "Lemmatization uses dictionary knowledge to find real root words, while stemming just chops off endings",
            },
            {
              id: "c",
              text: "They produce identical results on all words",
            },
            {
              id: "d",
              text: "Stemming works on sentences, lemmatization works on words",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Stemming applies crude rules to chop off word endings (e.g., 'happily' becomes 'happi' — not a real word). Lemmatization uses a dictionary and grammar rules to find the true root form (e.g., 'better' becomes 'good'). Lemmatization is more accurate but slower.",
        },
        {
          id: "nlp-preprocess-q2",
          question: "Why do we remove stop words during text preprocessing?",
          options: [
            { id: "a", text: "To make the text grammatically incorrect" },
            {
              id: "b",
              text: "Because common words like 'the', 'is', 'and' add noise without carrying meaningful information for most NLP tasks",
            },
            {
              id: "c",
              text: "To reduce the file size of the text document",
            },
            { id: "d", text: "Stop words cause errors in Python programs" },
          ],
          correctOptionId: "b",
          explanation:
            "Stop words (the, is, and, a, etc.) appear frequently in all texts but rarely carry useful meaning for tasks like sentiment analysis or topic classification. Removing them reduces noise and helps the model focus on the important content words.",
        },
        {
          id: "nlp-preprocess-q3",
          question:
            "What would the word 'running' become after tokenization and lemmatization?",
          options: [
            { id: "a", text: "runn" },
            { id: "b", text: "run" },
            { id: "c", text: "running" },
            { id: "d", text: "runner" },
          ],
          correctOptionId: "b",
          explanation:
            "Lemmatization converts 'running' to its base dictionary form 'run'. This is different from stemming, which might produce 'run' or 'runn' depending on the algorithm. Lemmatization always returns a valid word.",
        },
      ],
    },
  },
  {
    slug: "word-embeddings",
    title: "Word Embeddings",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "Words as Vectors in Space",
        content: `Imagine if every word lived at a specific address in a city. Words with similar meanings would be neighbors — "happy" and "joyful" would live on the same block, while "sad" would live across town. This is essentially what **word embeddings** do, except the "city" is a mathematical space with hundreds of dimensions.

**What is a Word Embedding?**
A word embedding converts a word into a list of numbers (a vector). For example:
- "king" might become [0.8, 0.2, -0.5, 0.9, ...]  (300 numbers!)
- "queen" might become [0.7, 0.3, -0.4, 0.85, ...]
- "apple" might become [-0.1, 0.6, 0.8, -0.2, ...]

Notice that "king" and "queen" have similar numbers because they have similar meanings, while "apple" has very different numbers.

**The Famous Example: king - man + woman = queen**
The most mind-blowing property of word embeddings is that you can do MATH with words:
- Take the vector for "king"
- Subtract the vector for "man"
- Add the vector for "woman"
- The result is closest to the vector for "queen"!

This works because the embedding has learned that "king" and "queen" differ in the same way "man" and "woman" differ — by the concept of gender. The model figured this out just by reading lots of text!

**How Are They Created?**
Models like Word2Vec and GloVe learn embeddings by reading billions of words and noticing patterns: words that appear in similar contexts get similar vectors. "The ___ sat on the mat" — the blank could be "cat", "dog", or "kitten", so those words end up with similar embeddings.`,
      },
      {
        type: "daily-example",
        title: "How Spotify Groups Similar Songs",
        content: `Spotify uses a technique inspired by word embeddings to understand music. Just like Word2Vec learns that words in similar contexts are similar, Spotify learns that **songs played in similar contexts (playlists) are similar**.

**How it works:**
1. Spotify looks at millions of user playlists
2. Songs that frequently appear together in playlists are considered "similar"
3. Each song gets a vector (like a word embedding, but for music)
4. Songs with similar vectors get grouped together

**Example:** If thousands of playlists contain both "Bohemian Rhapsody" by Queen and "Stairway to Heaven" by Led Zeppelin, these songs get similar vectors — even though they sound different, they share a "classic rock epic" quality that users associate.

**The "Discover Weekly" magic:** When Spotify recommends new songs:
- It takes the vectors of songs you love
- Finds other songs with similar vectors that you haven't heard
- Those become your Monday playlist!

This is the same principle as word embeddings: **things that appear in similar contexts have similar meanings** — whether those "things" are words in sentences or songs in playlists.

Netflix uses the same approach for movies, and Amazon uses it for products — "customers who bought X also bought Y" is an embedding concept!`,
      },
      {
        type: "diagram",
        title: "Word Vector Space",
        content: "How words are organized in vector space",
        metadata: {
          mermaidCode: `graph TD
    subgraph Royalty
        A["👑 king<br/>[0.8, 0.2, -0.5]"]
        B["👸 queen<br/>[0.7, 0.3, -0.4]"]
    end
    subgraph People
        C["👨 man<br/>[0.5, 0.1, -0.3]"]
        D["👩 woman<br/>[0.4, 0.2, -0.2]"]
    end
    subgraph Food
        E["🍎 apple<br/>[-0.1, 0.6, 0.8]"]
        F["🍊 orange<br/>[-0.05, 0.55, 0.75]"]
    end
    A ---|"gender direction"| B
    C ---|"gender direction"| D
    A ---|"royalty direction"| C
    B ---|"royalty direction"| D
    E ---|"similar meaning"| F
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fdf2f8,stroke:#ec4899
    style C fill:#eff6ff,stroke:#3b82f6
    style D fill:#fdf2f8,stroke:#ec4899
    style E fill:#f0fdf4,stroke:#22c55e
    style F fill:#fefce8,stroke:#eab308`,
          caption:
            "Words with similar meanings cluster together. The direction from man to woman is the same as from king to queen — the 'gender' direction in vector space.",
        },
      },
      {
        type: "code-example",
        title: "Word2Vec with Gensim",
        content:
          "Let's train word embeddings and explore word relationships using the Gensim library:",
        metadata: {
          language: "python",
          code: "from gensim.models import Word2Vec\nfrom gensim.models import KeyedVectors\nimport numpy as np\n\n# --- Option 1: Train your own Word2Vec ---\n# Sample corpus (in practice, you'd use millions of sentences)\nsentences = [\n    [\"the\", \"king\", \"rules\", \"the\", \"kingdom\"],\n    [\"the\", \"queen\", \"rules\", \"the\", \"kingdom\"],\n    [\"the\", \"man\", \"works\", \"in\", \"the\", \"field\"],\n    [\"the\", \"woman\", \"works\", \"in\", \"the\", \"office\"],\n    [\"the\", \"prince\", \"is\", \"the\", \"son\", \"of\", \"the\", \"king\"],\n    [\"the\", \"princess\", \"is\", \"the\", \"daughter\", \"of\", \"the\", \"queen\"],\n    [\"a\", \"dog\", \"is\", \"a\", \"loyal\", \"pet\"],\n    [\"a\", \"cat\", \"is\", \"an\", \"independent\", \"pet\"],\n]\n\n# Train the model\nmodel = Word2Vec(sentences, vector_size=50, window=3, min_count=1, epochs=100)\n\n# --- Option 2: Use pre-trained embeddings (recommended) ---\n# Download: https://drive.google.com/file/d/0B7XkCwpI5KDYNlNUTTlSS21pQmM\n# model = KeyedVectors.load_word2vec_format('GoogleNews-vectors-negative300.bin', binary=True)\n\n# Explore word similarities\nprint(\"Words most similar to 'king':\")\nfor word, score in model.wv.most_similar('king', topn=5):\n    print(f\"  {word}: {score:.4f}\")\n\n# The famous analogy: king - man + woman = ?\nprint(\"\\nking - man + woman = ?\")\nresult = model.wv.most_similar(positive=['king', 'woman'], negative=['man'], topn=3)\nfor word, score in result:\n    print(f\"  {word}: {score:.4f}\")\n\n# Get the actual vector for a word\nking_vector = model.wv['king']\nprint(f\"\\nVector for 'king' (first 10 dims): {king_vector[:10]}\")\nprint(f\"Vector dimensions: {len(king_vector)}\")\n\n# Calculate similarity between two words\nsimilarity = model.wv.similarity('king', 'queen')\nprint(f\"\\nSimilarity between 'king' and 'queen': {similarity:.4f}\")",
          filename: "word_embeddings.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Find Similar Words",
        content: "Explore word relationships using pre-trained embeddings",
        metadata: {
          prompt:
            "Using the Gensim library, load a Word2Vec model (you can train a simple one on provided sentences or use a pre-trained model). Then: (1) Find the 5 most similar words to 'computer', (2) Solve the analogy 'Paris is to France as Berlin is to ___', (3) Find which word doesn't belong in the list ['breakfast', 'lunch', 'dinner', 'laptop'].",
          hints: [
            "Use model.wv.most_similar('computer', topn=5) for finding similar words",
            "For analogies: model.wv.most_similar(positive=['berlin', 'france'], negative=['paris'])",
            "Use model.wv.doesnt_match(['breakfast', 'lunch', 'dinner', 'laptop']) for the odd-one-out",
            "If training your own, include sentences about countries/cities and meals for the exercise to work",
          ],
          sampleSolution: "from gensim.models import Word2Vec\n\n# Training corpus with relevant vocabulary\nsentences = [\n    [\"paris\", \"is\", \"the\", \"capital\", \"of\", \"france\"],\n    [\"berlin\", \"is\", \"the\", \"capital\", \"of\", \"germany\"],\n    [\"london\", \"is\", \"the\", \"capital\", \"of\", \"england\"],\n    [\"computer\", \"is\", \"a\", \"digital\", \"machine\"],\n    [\"laptop\", \"is\", \"a\", \"portable\", \"computer\"],\n    [\"phone\", \"is\", \"a\", \"mobile\", \"device\"],\n    [\"breakfast\", \"is\", \"a\", \"morning\", \"meal\"],\n    [\"lunch\", \"is\", \"an\", \"afternoon\", \"meal\"],\n    [\"dinner\", \"is\", \"an\", \"evening\", \"meal\"],\n] * 100  # Repeat for better training\n\nmodel = Word2Vec(sentences, vector_size=50, window=5, min_count=1, epochs=200)\n\n# 1. Similar to 'computer'\nprint(\"Similar to 'computer':\")\nfor word, score in model.wv.most_similar('computer', topn=5):\n    print(f\"  {word}: {score:.4f}\")\n\n# 2. Paris:France :: Berlin:?\nprint(\"\\nParis:France :: Berlin:?\")\nresult = model.wv.most_similar(positive=['berlin', 'france'], negative=['paris'], topn=3)\nfor word, score in result:\n    print(f\"  {word}: {score:.4f}\")\n\n# 3. Odd one out\nodd = model.wv.doesnt_match(['breakfast', 'lunch', 'dinner', 'laptop'])\nprint(f\"\\nOdd one out: {odd}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Google's Search Engine Understanding",
        content: `**Google** uses word embeddings as a foundational layer in their search engine, powering what they call "semantic search" — understanding what you MEAN, not just what you typed.

**Before Embeddings (Keyword Era):**
Searching "how to fix a leaky faucet" would only match pages containing those exact words. A page titled "DIY Plumbing Repair Guide" wouldn't show up even though it's highly relevant.

**After Embeddings (Semantic Era):**
Google's BERT and MUM models use embeddings to understand that "leaky faucet" and "plumbing repair" and "dripping tap" all live in the same region of vector space. Now your search matches conceptually related pages too.

**Key Applications at Google:**
- **Query Understanding** — "cheap flights NYC" and "affordable airfare New York" are understood as the same request because their embeddings are similar
- **Featured Snippets** — Google finds the paragraph that best answers your question by comparing the embedding of your query to embeddings of text passages
- **Multilingual Search** — Embeddings can map words across languages into the same space, so "dog" (English) and "Hund" (German) have similar vectors
- **Knowledge Graph** — Entities like "Barack Obama" get embeddings that capture relationships (president, Chicago, Democrat, etc.)

**Scale:** Google processes 8.5 billion searches per day. Every single one passes through embedding-based understanding. The Word2Vec paper, published by Google researchers in 2013, is one of the most cited AI papers ever, with over 40,000 citations.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "nlp-embeddings-q1",
          question: "What does a word embedding represent?",
          options: [
            { id: "a", text: "The dictionary definition of a word" },
            {
              id: "b",
              text: "A word converted into a list of numbers (vector) that captures its meaning and relationships",
            },
            { id: "c", text: "The number of times a word appears in a text" },
            { id: "d", text: "The position of a word in the alphabet" },
          ],
          correctOptionId: "b",
          explanation:
            "A word embedding is a dense vector (list of numbers, typically 100-300 dimensions) that represents a word's meaning. Words with similar meanings have similar vectors, enabling mathematical operations on language like the famous king - man + woman = queen.",
        },
        {
          id: "nlp-embeddings-q2",
          question:
            "Why does 'king - man + woman' result in a vector close to 'queen'?",
          options: [
            { id: "a", text: "It's a coincidence that only works for this example" },
            {
              id: "b",
              text: "The embedding learned that the gender relationship between man/woman is the same direction as king/queen in vector space",
            },
            {
              id: "c",
              text: "The words were manually programmed to have this relationship",
            },
            { id: "d", text: "Queen is alphabetically close to king" },
          ],
          correctOptionId: "b",
          explanation:
            "Word2Vec learns from context: 'king' and 'queen' appear in similar royal contexts, while 'man' and 'woman' appear in similar gender-related contexts. The model automatically learns that the vector difference between man and woman (the gender direction) is the same as between king and queen.",
        },
        {
          id: "nlp-embeddings-q3",
          question: "How does Word2Vec learn word embeddings?",
          options: [
            {
              id: "a",
              text: "By looking up words in a dictionary",
            },
            {
              id: "b",
              text: "By counting the letters in each word",
            },
            {
              id: "c",
              text: "By reading large amounts of text and learning that words appearing in similar contexts have similar meanings",
            },
            {
              id: "d",
              text: "By having humans label the meaning of each word",
            },
          ],
          correctOptionId: "c",
          explanation:
            "Word2Vec is trained on billions of words of text. It learns by predicting which words appear near other words (Skip-gram) or predicting a word from its neighbors (CBOW). Words that share similar neighboring words end up with similar vectors — this is the distributional hypothesis: 'you shall know a word by the company it keeps.'",
        },
      ],
    },
  },
  {
    slug: "sequence-models",
    title: "Sequence Models for NLP",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "Processing Text One Word at a Time",
        content: `When you read a sentence, you don't look at all words simultaneously — you read them **one by one**, and each word changes your understanding of the sentence. Sequence models work the same way.

**What is a Sequence Model?**
A sequence model is a neural network designed to process data that comes in a specific order — like words in a sentence, notes in a melody, or stock prices over time. The key idea is that **order matters**: "dog bites man" and "man bites dog" use the same words but mean very different things.

**Recurrent Neural Networks (RNNs)**
The simplest sequence model is the RNN. It reads one word at a time and maintains a "memory" (hidden state) that gets updated with each word:
- Read "The" → memory knows we started a sentence
- Read "movie" → memory knows we're talking about a film
- Read "was" → memory is waiting for a description
- Read "terrible" → memory knows the sentiment is negative

**The Memory Problem**
Basic RNNs have short memories — by the time they reach the end of a long sentence, they've forgotten the beginning. This is called the **vanishing gradient problem**.

**LSTM (Long Short-Term Memory) to the Rescue**
LSTMs are upgraded RNNs with a special "memory cell" that can:
- **Remember** important information for a long time (like the subject of a paragraph)
- **Forget** irrelevant details (like filler words)
- **Update** selectively based on new input

Think of LSTM as reading a book with a highlighter — it marks the important parts and ignores the rest, even across many pages.

**Sequence-to-Sequence (Seq2Seq)**
For tasks like translation, you need to read an ENTIRE input sequence and then produce an output sequence. Seq2Seq uses two models: an **encoder** (reads and compresses the input) and a **decoder** (generates the output). This is the foundation of early machine translation systems.`,
      },
      {
        type: "daily-example",
        title: "Reading a Book Chapter by Chapter",
        content: `Sequence models process information exactly like you read a book — one piece at a time, building understanding as you go.

**Chapter 1:** You meet the main character, Sarah, a detective in New York. Your brain stores: "main character = Sarah, detective, NYC."

**Chapter 5:** A mysterious letter arrives. Your brain connects this to Chapter 1 — Sarah's detective skills will be important. An RNN might have forgotten Sarah's profession by now, but an **LSTM remembers** because it deemed that detail important.

**Chapter 10:** The mystery is solved. Your brain connects clues from chapters 1, 5, and 8. You understand the full story because your brain maintained a running memory.

**This is exactly how sequence models work:**
- Each chapter = a word or token in a sentence
- Your running understanding = the hidden state
- Your ability to remember key details = LSTM memory cell
- Your final understanding of the whole book = the model's output

**Real-world sequence processing you use daily:**
- **Autocomplete** — Your phone predicts the next word based on the sequence so far
- **Voice assistants** — Siri processes your speech word by word to understand the command
- **Email spam filters** — Reads the email sequentially, looking for suspicious patterns
- **Music playlists** — Spotify's algorithm considers the sequence of songs you played to suggest the next one`,
      },
      {
        type: "diagram",
        title: "Seq2Seq Architecture",
        content: "How sequence-to-sequence models work for translation",
        metadata: {
          mermaidCode: `graph LR
    subgraph Encoder["🔤 Encoder (Reads Input)"]
        A["I"] --> E1["RNN"]
        E1 --> E2["RNN"]
        B["love"] --> E2
        E2 --> E3["RNN"]
        C["cats"] --> E3
    end
    subgraph Context["💭"]
        E3 --> CTX["Context<br/>Vector"]
    end
    subgraph Decoder["🔡 Decoder (Generates Output)"]
        CTX --> D1["RNN"]
        D1 --> D2["RNN"]
        D2 --> D3["RNN"]
        D1 --> X["J'aime"]
        D2 --> Y["les"]
        D3 --> Z["chats"]
    end
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#eff6ff,stroke:#3b82f6
    style C fill:#eff6ff,stroke:#3b82f6
    style CTX fill:#fefce8,stroke:#eab308
    style X fill:#f0fdf4,stroke:#22c55e
    style Y fill:#f0fdf4,stroke:#22c55e
    style Z fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "The encoder reads 'I love cats' word by word, compresses the meaning into a context vector, and the decoder generates the French translation 'J'aime les chats' word by word.",
        },
      },
      {
        type: "code-example",
        title: "Simple Text Classifier with LSTM",
        content:
          "Let's build a sentiment classifier using an LSTM that reads movie reviews word by word:",
        metadata: {
          language: "python",
          code: "import tensorflow as tf\nfrom tensorflow.keras.preprocessing.text import Tokenizer\nfrom tensorflow.keras.preprocessing.sequence import pad_sequences\nimport numpy as np\n\n# Sample movie reviews dataset\nreviews = [\n    \"This movie was absolutely wonderful and amazing\",\n    \"Terrible film I wasted two hours of my life\",\n    \"Great acting and beautiful cinematography loved it\",\n    \"Boring plot terrible script worst movie ever\",\n    \"Masterpiece of modern cinema highly recommended\",\n    \"Awful movie do not waste your time or money\",\n    \"Incredible story that kept me on edge of my seat\",\n    \"Disappointing and dull nothing special about it\",\n]\nlabels = np.array([1, 0, 1, 0, 1, 0, 1, 0])  # 1=positive, 0=negative\n\n# Step 1: Convert words to numbers\ntokenizer = Tokenizer(num_words=1000, oov_token=\"<OOV>\")\ntokenizer.fit_on_texts(reviews)\nsequences = tokenizer.texts_to_sequences(reviews)\nprint(\"Word index (sample):\", dict(list(tokenizer.word_index.items())[:5]))\n\n# Step 2: Pad sequences to same length (LSTMs need fixed-length input)\npadded = pad_sequences(sequences, maxlen=10, padding='post')\nprint(\"Padded shape:\", padded.shape)  # (8, 10)\n\n# Step 3: Build the LSTM model\nmodel = tf.keras.Sequential([\n    # Embedding layer: converts word IDs to dense vectors\n    tf.keras.layers.Embedding(input_dim=1000, output_dim=16, input_length=10),\n\n    # LSTM layer: processes the sequence and maintains memory\n    tf.keras.layers.LSTM(32),\n\n    # Dense layer: makes the final positive/negative prediction\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\n\nmodel.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])\nmodel.summary()\n\n# Step 4: Train the model\nhistory = model.fit(padded, labels, epochs=50, verbose=0)\nprint(f\"\\nTraining accuracy: {history.history['accuracy'][-1]:.2%}\")\n\n# Step 5: Test on new reviews\nnew_reviews = [\"This movie was great I loved it\", \"Terrible waste of time\"]\nnew_sequences = tokenizer.texts_to_sequences(new_reviews)\nnew_padded = pad_sequences(new_sequences, maxlen=10, padding='post')\npredictions = model.predict(new_padded)\n\nfor review, pred in zip(new_reviews, predictions):\n    sentiment = \"Positive\" if pred[0] > 0.5 else \"Negative\"\n    print(f\"'{review}' -> {sentiment} ({pred[0]:.2%})\")",
          filename: "lstm_classifier.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Build a Sentiment Classifier",
        content: "Create your own LSTM-based sentiment analysis model",
        metadata: {
          prompt:
            "Build an LSTM sentiment classifier using the IMDB movie review dataset built into Keras. Your model should: (1) Load the IMDB dataset with tf.keras.datasets.imdb, (2) Pad sequences to a max length of 200, (3) Build a model with Embedding, LSTM, and Dense layers, (4) Train for 5 epochs, (5) Evaluate on the test set and print the accuracy.",
          hints: [
            "Load data: (x_train, y_train), (x_test, y_test) = tf.keras.datasets.imdb.load_data(num_words=10000)",
            "Pad sequences: x_train = pad_sequences(x_train, maxlen=200)",
            "Use Embedding(10000, 128, input_length=200) as the first layer",
            "A single LSTM(64) layer followed by Dense(1, activation='sigmoid') works well",
          ],
          sampleSolution: "import tensorflow as tf\nfrom tensorflow.keras.preprocessing.sequence import pad_sequences\n\n# Load IMDB dataset (top 10,000 most common words)\n(x_train, y_train), (x_test, y_test) = tf.keras.datasets.imdb.load_data(num_words=10000)\n\n# Pad sequences to uniform length\nmax_len = 200\nx_train = pad_sequences(x_train, maxlen=max_len)\nx_test = pad_sequences(x_test, maxlen=max_len)\n\n# Build the model\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Embedding(10000, 128, input_length=max_len),\n    tf.keras.layers.LSTM(64),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\n\nmodel.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])\n\n# Train\nhistory = model.fit(x_train, y_train, epochs=5, batch_size=64, validation_split=0.2)\n\n# Evaluate\nloss, accuracy = model.evaluate(x_test, y_test)\nprint(f\"Test accuracy: {accuracy:.2%}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Google Translate",
        content: `**Google Translate** serves over 500 million users daily, translating between 130+ languages. Sequence models are at the heart of how it works.

**The Evolution:**
- **2006-2016: Statistical MT** — Used phrase-based statistical models that translated chunks of text independently. Results were often awkward: "The spirit is willing but the flesh is weak" translated to Russian and back became "The vodka is good but the meat is rotten."
- **2016: Neural MT (Seq2Seq)** — Google switched to sequence-to-sequence models with LSTM encoders and decoders. Quality jumped so dramatically that it was equivalent to years of improvement overnight.
- **2017-Present: Transformer-based** — Replaced LSTMs with attention-based Transformers (we'll cover these next!).

**How Seq2Seq Worked in Google Translate:**
1. **Encoder** reads the entire source sentence word by word, building a context representation
2. **Context vector** captures the full meaning of the source sentence
3. **Decoder** generates the translation word by word, using the context plus all previously generated words

**Key Challenges Solved by LSTMs:**
- **Word order differences** — English "I eat sushi" = Japanese "I sushi eat" — the LSTM encoder captures meaning regardless of word order
- **Long sentences** — LSTM memory cells remember the subject at the start even in a 50-word sentence
- **Gender agreement** — In French, "the big red car" = "la grande voiture rouge" — LSTMs track that "car" (voiture) is feminine

**Impact:** The switch to neural sequence models improved Google Translate's quality by more than the cumulative improvements of the previous 10 years combined. It reduced translation errors by 60% for many language pairs.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "nlp-sequence-q1",
          question:
            "What is the main advantage of LSTM over a basic RNN?",
          options: [
            { id: "a", text: "LSTM is faster to train" },
            {
              id: "b",
              text: "LSTM can remember important information over long sequences, solving the vanishing gradient problem",
            },
            { id: "c", text: "LSTM uses less memory" },
            {
              id: "d",
              text: "LSTM doesn't need training data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Basic RNNs suffer from the vanishing gradient problem — they 'forget' information from early in the sequence by the time they reach the end. LSTMs solve this with a special memory cell that can selectively remember and forget information, allowing them to handle long sequences effectively.",
        },
        {
          id: "nlp-sequence-q2",
          question:
            "In a Seq2Seq model, what is the role of the encoder?",
          options: [
            {
              id: "a",
              text: "To generate the output translation word by word",
            },
            {
              id: "b",
              text: "To read the entire input sequence and compress it into a context vector representing its meaning",
            },
            {
              id: "c",
              text: "To check the grammar of the input",
            },
            { id: "d", text: "To encrypt the data for security" },
          ],
          correctOptionId: "b",
          explanation:
            "The encoder reads the input sequence (e.g., an English sentence) word by word and compresses the full meaning into a fixed-size context vector. This context vector is then passed to the decoder, which uses it to generate the output sequence (e.g., the French translation).",
        },
        {
          id: "nlp-sequence-q3",
          question:
            "Why do sequence models process text one word at a time instead of all at once?",
          options: [
            { id: "a", text: "Because computers can only handle one word at a time" },
            {
              id: "b",
              text: "Because word order matters — 'dog bites man' and 'man bites dog' have different meanings that depend on sequence",
            },
            {
              id: "c",
              text: "To save memory on the computer",
            },
            { id: "d", text: "It's just tradition from older computers" },
          ],
          correctOptionId: "b",
          explanation:
            "Language is inherently sequential — the meaning of a sentence depends heavily on word order. Processing words one at a time allows the model to build up context and understand how each word relates to the ones before it. This is why 'dog bites man' (normal event) and 'man bites dog' (headline news!) are understood differently.",
        },
      ],
    },
  },
  {
    slug: "transformers",
    title: "Transformers & Attention",
    order: 4,
    relatedDemoSlug: "attention-mechanism",
    sections: [
      {
        type: "explanation",
        title: "The Attention Mechanism — A Classroom Analogy",
        content: `Imagine a student sitting in a long lecture. The professor says many things, but the student doesn't give equal focus to every word — they **pay more attention** to the important parts and less to the filler. This is exactly how the **attention mechanism** works in AI.

**The Problem with Seq2Seq**
Remember how Seq2Seq models compress an entire sentence into one context vector? That's like asking a student to summarize a 2-hour lecture in a single sentence — a lot of detail gets lost. For long texts, this bottleneck is devastating.

**Attention: The Breakthrough**
The attention mechanism lets the model look back at ALL the input words when generating each output word, and decide which input words are most relevant right now.

When translating "The cat sat on the mat" to French:
- Generating "Le" → attention focuses on "The"
- Generating "chat" → attention focuses on "cat"
- Generating "assis" → attention focuses on "sat"

The model learns WHERE to look, not just WHAT it read.

**Transformers: Attention is All You Need**
In 2017, Google published a groundbreaking paper called "Attention Is All You Need" that proposed the **Transformer** — a model built ENTIRELY on attention, with no RNNs or LSTMs at all.

Key innovations:
- **Self-Attention** — Each word attends to every other word in the sentence, understanding relationships like "it" refers to "cat"
- **Multi-Head Attention** — Multiple attention patterns run in parallel, each capturing different relationships (grammar, meaning, coreference)
- **Positional Encoding** — Since Transformers don't process words sequentially, they add position information so the model knows word order
- **Parallelization** — Unlike RNNs that process one word at a time, Transformers process ALL words simultaneously, making them much faster to train

**Why Transformers Changed Everything**
Transformers are the foundation of virtually every modern AI system:
- **BERT** (Google) — Understands text by attending to words in both directions
- **GPT** (OpenAI) — Generates text by attending to all previous words
- **T5, PaLM, LLaMA, Claude** — All Transformer-based

The Transformer is arguably the most important architecture in AI history.`,
      },
      {
        type: "daily-example",
        title: "Reading a Long Email and Focusing on Key Parts",
        content: `Imagine you receive a long email from your boss:

"Hi team, I hope everyone had a great weekend. The weather has been lovely lately. Anyway, regarding the **quarterly report**, it's due by **Friday at 5 PM**. Please include sales figures from Q3. Also, the office will be **closed next Monday** for maintenance. Let me know if you have questions about the report format. Best regards, Sarah."

**How you read it (like a Transformer with attention):**

Your brain doesn't give equal weight to every sentence. You automatically:
- **HIGH attention** to: "quarterly report", "Friday at 5 PM", "closed next Monday"
- **LOW attention** to: "great weekend", "weather has been lovely"
- **MEDIUM attention** to: "sales figures from Q3", "report format"

**This is exactly what Transformer attention does:**
- For each word it generates, it assigns an **attention score** to every input word
- High scores = "this word is important for what I'm doing right now"
- Low scores = "this word is less relevant right now"

**Self-attention goes further.** When processing the word "it" in "it's due by Friday", the Transformer's self-attention looks at all previous words and figures out that "it" refers to "quarterly report" — not "weekend" or "weather." This ability to connect related words across long distances is what makes Transformers so powerful.

Every time you use ChatGPT, Google Search, or a smart email reply — a Transformer is paying attention to your words, just like you pay attention to the important parts of an email.`,
      },
      {
        type: "diagram",
        title: "Simplified Transformer Architecture",
        content: "How the Transformer processes text using attention",
        metadata: {
          mermaidCode: `graph TD
    A["📝 Input Text<br/>'The cat sat on the mat'"] --> B["🔢 Token Embeddings<br/>+ Positional Encoding"]
    B --> C["🔍 Multi-Head<br/>Self-Attention"]
    C --> D["Each word attends to<br/>every other word"]
    D --> E["➕ Add & Normalize"]
    E --> F["🧠 Feed-Forward<br/>Neural Network"]
    F --> G["➕ Add & Normalize"]
    G --> H{"Repeat N times<br/>(6-96 layers)"}
    H -->|More layers| C
    H -->|Done| I["📤 Output<br/>Predictions"]
    style A fill:#fef2f2,stroke:#ef4444
    style B fill:#fefce8,stroke:#eab308
    style C fill:#eff6ff,stroke:#3b82f6
    style F fill:#f0fdf4,stroke:#22c55e
    style I fill:#f5f3ff,stroke:#8b5cf6`,
          caption:
            "A Transformer block: input goes through self-attention (understanding word relationships), then a feed-forward network (processing), repeated many times. GPT-3 has 96 of these blocks stacked!",
        },
      },
      {
        type: "code-example",
        title: "Using HuggingFace Transformers",
        content:
          "HuggingFace makes it easy to use pre-trained Transformer models. Let's explore several tasks:",
        metadata: {
          language: "python",
          code: "from transformers import pipeline\nimport torch\n\n# --- Sentiment Analysis ---\nclassifier = pipeline(\"sentiment-analysis\")\nresult = classifier(\"I absolutely loved this movie! The acting was superb.\")\nprint(\"Sentiment:\", result)\n# Output: [{'label': 'POSITIVE', 'score': 0.9998}]\n\n# --- Text Generation (GPT-2) ---\ngenerator = pipeline(\"text-generation\", model=\"gpt2\")\nresult = generator(\n    \"Artificial intelligence will\",\n    max_length=50,\n    num_return_sequences=1\n)\nprint(\"\\nGenerated text:\", result[0][\"generated_text\"])\n\n# --- Named Entity Recognition ---\nner = pipeline(\"ner\", grouped_entities=True)\nresult = ner(\"Elon Musk founded SpaceX in Hawthorne, California.\")\nprint(\"\\nEntities found:\")\nfor entity in result:\n    print(f\"  {entity['word']}: {entity['entity_group']} ({entity['score']:.2%})\")\n\n# --- Question Answering ---\nqa = pipeline(\"question-answering\")\ncontext = \"\"\"The Transformer architecture was introduced in the 2017 paper\n'Attention Is All You Need' by Vaswani et al. at Google. It replaced\nrecurrent neural networks and became the foundation for models like\nBERT, GPT, and T5.\"\"\"\n\nresult = qa(question=\"Who created the Transformer?\", context=context)\nprint(f\"\\nAnswer: {result['answer']} (confidence: {result['score']:.2%})\")\n\n# --- Zero-Shot Classification ---\nzero_shot = pipeline(\"zero-shot-classification\")\nresult = zero_shot(\n    \"The new iPhone has an amazing camera and great battery life\",\n    candidate_labels=[\"technology\", \"sports\", \"cooking\", \"politics\"]\n)\nprint(\"\\nZero-shot classification:\")\nfor label, score in zip(result[\"labels\"], result[\"scores\"]):\n    print(f\"  {label}: {score:.2%}\")",
          filename: "huggingface_transformers.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Classify Text with BERT",
        content: "Use a pre-trained BERT model to classify text",
        metadata: {
          prompt:
            "Using HuggingFace Transformers, build a text classification pipeline that: (1) Loads a pre-trained BERT model for sentiment analysis, (2) Classifies a list of 5 product reviews as positive or negative, (3) Prints each review with its predicted sentiment and confidence score, (4) Calculates the overall average sentiment score.",
          hints: [
            "Use pipeline('sentiment-analysis') for a quick start — it loads a fine-tuned BERT model",
            "Pass a list of strings to classify multiple texts at once",
            "Each result has a 'label' (POSITIVE/NEGATIVE) and 'score' (confidence)",
            "For average: sum scores where POSITIVE adds and NEGATIVE subtracts",
          ],
          sampleSolution: "from transformers import pipeline\n\n# Load pre-trained sentiment analysis model (BERT-based)\nclassifier = pipeline(\"sentiment-analysis\")\n\n# Product reviews to classify\nreviews = [\n    \"Absolutely love this product! Best purchase I've made this year.\",\n    \"Terrible quality. Broke after just one week of use.\",\n    \"Pretty good for the price. Does what it's supposed to do.\",\n    \"Worst customer service experience ever. Never buying again.\",\n    \"Amazing build quality and fast shipping. Highly recommend!\"\n]\n\n# Classify all reviews\nresults = classifier(reviews)\n\n# Display results\nprint(\"Product Review Sentiment Analysis\")\nprint(\"=\" * 50)\nscores = []\nfor review, result in zip(reviews, results):\n    sentiment = result['label']\n    confidence = result['score']\n    # Convert to -1 to 1 scale\n    score = confidence if sentiment == 'POSITIVE' else -confidence\n    scores.append(score)\n    print(f\"Review: {review[:50]}...\")\n    print(f\"  -> {sentiment} ({confidence:.2%})\\n\")\n\navg_score = sum(scores) / len(scores)\noverall = \"Positive\" if avg_score > 0 else \"Negative\"\nprint(f\"Overall Sentiment: {overall} (avg score: {avg_score:.2f})\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "ChatGPT and the GPT Architecture",
        content: `**OpenAI's ChatGPT** is the most well-known application of Transformer architecture, and it has fundamentally changed how we interact with AI.

**How GPT Works (Simplified):**
1. **Architecture** — GPT is a "decoder-only" Transformer. It reads your prompt using self-attention and generates a response one token at a time.
2. **Pre-training** — GPT was trained on hundreds of billions of words from the internet, learning patterns of language, facts, reasoning, and coding.
3. **Attention at Scale** — GPT-4 is estimated to have over 1.7 trillion parameters across hundreds of Transformer layers. Each layer applies multi-head attention to capture different types of relationships.
4. **RLHF** — After pre-training, GPT is fine-tuned using Reinforcement Learning from Human Feedback to be helpful, harmless, and honest.

**The Attention Mechanism in Action:**
When you ask ChatGPT "What is the capital of France?":
- Self-attention connects "capital" with "France" (high attention score)
- It connects "What is" with the expected answer format
- Across many layers, it builds up the representation that leads to generating "Paris"

**The Scale of Transformers:**
| Model | Parameters | Transformer Layers | Training Data |
|-------|-----------|-------------------|--------------|
| BERT | 340M | 24 | 16GB text |
| GPT-2 | 1.5B | 48 | 40GB text |
| GPT-3 | 175B | 96 | 570GB text |
| GPT-4 | ~1.7T | ~120 | ~13T tokens |

**Impact:** The Transformer paper "Attention Is All You Need" (2017) has become the most influential AI paper of the decade. Every major AI lab — Google, OpenAI, Anthropic, Meta — now builds on this architecture. From ChatGPT to Google Search to GitHub Copilot, Transformers power the AI revolution.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "nlp-transformers-q1",
          question:
            "What is the key advantage of the attention mechanism over traditional RNN-based models?",
          options: [
            {
              id: "a",
              text: "Attention uses less training data",
            },
            {
              id: "b",
              text: "Attention allows the model to focus on relevant parts of the input regardless of distance, and processes all words in parallel",
            },
            {
              id: "c",
              text: "Attention models are smaller and simpler",
            },
            {
              id: "d",
              text: "Attention only works with English text",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Attention lets the model directly connect any two words regardless of how far apart they are (solving the long-range dependency problem) and processes all positions in parallel (making training much faster than sequential RNNs). This combination of better quality and faster training is why Transformers replaced RNNs.",
        },
        {
          id: "nlp-transformers-q2",
          question:
            "What does 'self-attention' mean in a Transformer?",
          options: [
            {
              id: "a",
              text: "The model pays attention to itself and ignores the input",
            },
            {
              id: "b",
              text: "Each word in the input attends to every other word in the same input to understand relationships between them",
            },
            {
              id: "c",
              text: "The model only focuses on the most recent word",
            },
            {
              id: "d",
              text: "The model automatically selects the best training data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "In self-attention, each word in the input computes attention scores with every other word in the same sequence. This lets the model understand relationships like pronouns ('it' refers to 'cat'), modifiers ('big' describes 'house'), and long-range dependencies. 'Self' means attending within the same sequence, as opposed to cross-attention between two different sequences.",
        },
        {
          id: "nlp-transformers-q3",
          question:
            "Why do Transformers need positional encoding?",
          options: [
            {
              id: "a",
              text: "To encrypt the data for privacy",
            },
            {
              id: "b",
              text: "Because Transformers process all words simultaneously, they need positional information to know the order of words",
            },
            {
              id: "c",
              text: "To reduce the number of parameters",
            },
            {
              id: "d",
              text: "Positional encoding is optional and not actually needed",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Unlike RNNs that naturally know word order (they process sequentially), Transformers process all words at the same time. Without positional encoding, the model would see 'dog bites man' and 'man bites dog' as identical! Positional encoding adds information about each word's position so the model understands sequence order.",
        },
      ],
    },
  },
  {
    slug: "sentiment-analysis",
    title: "Sentiment Analysis",
    order: 5,
    relatedDemoSlug: "sentiment-analysis",
    sections: [
      {
        type: "explanation",
        title: "Detecting Emotions in Text",
        content: `**Sentiment analysis** is the AI task of determining whether a piece of text expresses a positive, negative, or neutral opinion. It's one of the most widely used NLP applications in the real world.

**What Does Sentiment Analysis Do?**
Given any text, it answers the question: "How does the writer feel?" For example:
- "I love this phone!" → **Positive** (high confidence)
- "The battery dies too quickly." → **Negative** (high confidence)
- "The phone is black." → **Neutral** (no opinion expressed)

**Levels of Sentiment Analysis:**

1. **Document Level** — What's the overall sentiment of this entire review? (positive/negative/neutral)
2. **Sentence Level** — Each sentence might have different sentiment: "The camera is amazing (positive) but the price is too high (negative)."
3. **Aspect-Based** — Analyze sentiment for SPECIFIC features: Camera: positive, Battery: negative, Design: positive
4. **Emotion Detection** — Go beyond positive/negative to detect specific emotions: joy, anger, sadness, surprise, fear

**How Does It Work?**

**Approach 1: Rule-Based (Simple)**
Use a dictionary of positive words ("amazing", "love", "great") and negative words ("terrible", "hate", "awful"). Count which side wins. Quick but limited — it can't understand sarcasm or context.

**Approach 2: Machine Learning (Better)**
Train a model on thousands of labeled reviews. The model learns patterns: which words, phrases, and combinations indicate positive or negative sentiment. This handles context better.

**Approach 3: Deep Learning / Transformers (Best)**
Use pre-trained models like BERT that understand language deeply. They can handle:
- **Sarcasm:** "Oh great, another meeting" → Negative (despite "great")
- **Negation:** "Not bad at all" → Positive (despite "bad")
- **Context:** "This movie will kill you" → Positive (it's amazing) vs. a literal threat

**Why Is It Hard?**
- Sarcasm: "What a wonderful way to spend my Saturday" (said about jury duty)
- Implicit sentiment: "The delivery took 3 weeks" (negative, but no negative words)
- Mixed sentiment: "Great food but terrible service"
- Domain-specific: "This stock is sick" (positive in finance slang)`,
      },
      {
        type: "daily-example",
        title: "Product Review Analysis on Amazon",
        content: `Every time you browse Amazon, sentiment analysis is working behind the scenes to help you make better purchasing decisions.

**What you see:**
- Star ratings (1-5 stars)
- "Most helpful" reviews at the top
- Summary like "Customers love the battery life but dislike the weight"
- Highlighted phrases: "great camera" (green), "poor build quality" (red)

**What's happening behind the scenes:**

1. **Review Ingestion** — Amazon receives millions of reviews daily. Each review is processed through an NLP pipeline.

2. **Aspect Extraction** — The system identifies WHAT the reviewer is talking about:
   - "The battery lasts all day" → Aspect: battery life
   - "Screen is gorgeous" → Aspect: display quality
   - "Too heavy for my pocket" → Aspect: weight/portability

3. **Sentiment Scoring** — Each aspect gets a sentiment score:
   - Battery life: +0.92 (very positive)
   - Display: +0.88 (positive)
   - Weight: -0.65 (negative)

4. **Aggregation** — Across thousands of reviews, Amazon builds a sentiment profile for each product.

5. **Summary Generation** — "86% of reviewers mentioned great battery life. 23% complained about weight."

**Why this matters to YOU:**
- You can quickly understand 10,000 reviews without reading them all
- You see exactly WHICH features are loved and which are criticized
- Fake reviews with generic praise ("Great product!!!") get filtered by comparing their sentiment patterns to verified purchase reviews

This same technology powers Yelp restaurant reviews, Google Maps business reviews, and Airbnb host ratings.`,
      },
      {
        type: "diagram",
        title: "Sentiment Analysis Pipeline",
        content: "End-to-end flow from raw text to sentiment prediction",
        metadata: {
          mermaidCode: `graph TD
    A["📝 Raw Text<br/>'The camera is great but<br/>battery life is terrible'"] --> B["🧹 Preprocessing<br/>Tokenize, clean, normalize"]
    B --> C["🔍 Aspect Extraction<br/>camera, battery life"]
    C --> D["🧠 Sentiment Model<br/>BERT / LSTM / Rules"]
    D --> E["📊 Sentiment Scores"]
    E --> F["📸 Camera: +0.91<br/>Positive"]
    E --> G["🔋 Battery: -0.87<br/>Negative"]
    F --> H["📋 Final Report<br/>Mixed sentiment:<br/>Positive camera,<br/>Negative battery"]
    G --> H
    style A fill:#fef2f2,stroke:#ef4444
    style B fill:#fefce8,stroke:#eab308
    style D fill:#eff6ff,stroke:#3b82f6
    style F fill:#f0fdf4,stroke:#22c55e
    style G fill:#fef2f2,stroke:#ef4444
    style H fill:#f5f3ff,stroke:#8b5cf6`,
          caption:
            "A sentiment analysis pipeline breaks text into aspects, scores each one, and produces a comprehensive sentiment report.",
        },
      },
      {
        type: "code-example",
        title: "Building a Sentiment Classifier",
        content:
          "Let's build sentiment analysis from scratch and also use pre-trained models:",
        metadata: {
          language: "python",
          code: "# === Method 1: Simple Rule-Based Approach ===\ndef rule_based_sentiment(text):\n    positive_words = {'love', 'great', 'amazing', 'excellent', 'wonderful',\n                      'fantastic', 'awesome', 'best', 'good', 'happy'}\n    negative_words = {'hate', 'terrible', 'awful', 'worst', 'bad',\n                      'horrible', 'poor', 'disappointed', 'boring', 'ugly'}\n\n    words = text.lower().split()\n    pos_count = sum(1 for w in words if w in positive_words)\n    neg_count = sum(1 for w in words if w in negative_words)\n\n    if pos_count > neg_count:\n        return \"Positive\", pos_count / (pos_count + neg_count)\n    elif neg_count > pos_count:\n        return \"Negative\", neg_count / (pos_count + neg_count)\n    return \"Neutral\", 0.5\n\n# Test rule-based\ntexts = [\n    \"This movie was absolutely amazing and wonderful!\",\n    \"Terrible film, worst experience ever. Awful acting.\",\n    \"The product arrived on time in a brown box.\"\n]\n\nprint(\"=== Rule-Based Sentiment ===\")\nfor text in texts:\n    sentiment, confidence = rule_based_sentiment(text)\n    print(f\"  '{text[:45]}...' -> {sentiment} ({confidence:.0%})\")\n\n# === Method 2: ML with scikit-learn ===\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\n# Training data\nreviews = [\n    \"I love this product it is amazing\",\n    \"Best purchase ever highly recommend\",\n    \"Great quality and fast shipping\",\n    \"Wonderful experience will buy again\",\n    \"Terrible waste of money do not buy\",\n    \"Awful product broke after one day\",\n    \"Worst purchase horrible quality\",\n    \"Disappointed very poor craftsmanship\",\n]\nlabels = [1, 1, 1, 1, 0, 0, 0, 0]  # 1=positive, 0=negative\n\n# Convert text to numbers using TF-IDF\nvectorizer = TfidfVectorizer()\nX = vectorizer.fit_transform(reviews)\n\n# Train a classifier\nclf = LogisticRegression()\nclf.fit(X, labels)\n\n# Predict on new reviews\nnew_reviews = [\"This product is amazing and great\", \"Terrible quality very disappointed\"]\nnew_X = vectorizer.transform(new_reviews)\npredictions = clf.predict(new_X)\nprobabilities = clf.predict_proba(new_X)\n\nprint(\"\\n=== ML-Based Sentiment ===\")\nfor review, pred, prob in zip(new_reviews, predictions, probabilities):\n    sentiment = \"Positive\" if pred == 1 else \"Negative\"\n    confidence = max(prob)\n    print(f\"  '{review}' -> {sentiment} ({confidence:.0%})\")\n\n# === Method 3: Pre-trained Transformer (Best) ===\nfrom transformers import pipeline\n\nanalyzer = pipeline(\"sentiment-analysis\")\nresults = analyzer([\n    \"I absolutely loved this movie!\",\n    \"What a waste of time, terrible acting.\",\n    \"Oh great, another Monday morning.\",  # sarcasm!\n])\n\nprint(\"\\n=== Transformer-Based Sentiment ===\")\nfor result in results:\n    print(f\"  {result['label']}: {result['score']:.2%}\")",
          filename: "sentiment_analysis.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself: Analyze Movie Reviews",
        content: "Build a complete sentiment analysis system for movie reviews",
        metadata: {
          prompt:
            "Build a sentiment analysis system that: (1) Takes a list of 10 movie reviews (write 5 positive, 5 negative), (2) Uses a HuggingFace Transformer pipeline to classify each review, (3) Groups results by sentiment and displays a summary, (4) Identifies the most positive and most negative review, (5) Calculates the overall sentiment distribution (e.g., '60% positive, 40% negative').",
          hints: [
            "Use pipeline('sentiment-analysis') from HuggingFace transformers",
            "Each result has 'label' (POSITIVE/NEGATIVE) and 'score' (confidence)",
            "Use max() with a key function to find the most positive/negative review",
            "Track counts of positive and negative for the distribution calculation",
          ],
          sampleSolution: "from transformers import pipeline\n\n# Initialize the sentiment analysis pipeline\nanalyzer = pipeline(\"sentiment-analysis\")\n\n# 10 movie reviews (5 positive, 5 negative)\nreviews = [\n    \"An absolute masterpiece! The cinematography took my breath away.\",\n    \"Brilliant performances by the entire cast. A must-watch film.\",\n    \"Heartwarming story that made me laugh and cry. Loved every minute.\",\n    \"One of the best films this year. The director outdid themselves.\",\n    \"A fun and entertaining ride from start to finish. Highly recommend!\",\n    \"Painfully boring. I fell asleep halfway through the movie.\",\n    \"Terrible script and wooden acting. A complete waste of time.\",\n    \"The plot made no sense. Full of cliches and predictable twists.\",\n    \"Overhyped and underwhelming. Save your money and skip this one.\",\n    \"Worst movie I have seen all year. Regret watching it.\"\n]\n\n# Classify all reviews\nresults = analyzer(reviews)\n\n# Display and organize results\npositive_reviews = []\nnegative_reviews = []\n\nprint(\"Movie Review Sentiment Analysis\")\nprint(\"=\" * 55)\nfor review, result in zip(reviews, results):\n    label = result['label']\n    score = result['score']\n    print(f\"[{label:8}] ({score:.1%}) {review[:50]}...\")\n    if label == 'POSITIVE':\n        positive_reviews.append((review, score))\n    else:\n        negative_reviews.append((review, score))\n\n# Find extremes\nmost_positive = max(positive_reviews, key=lambda x: x[1])\nmost_negative = max(negative_reviews, key=lambda x: x[1])\n\nprint(f\"\\nMost positive: {most_positive[0][:50]}... ({most_positive[1]:.1%})\")\nprint(f\"Most negative: {most_negative[0][:50]}... ({most_negative[1]:.1%})\")\n\n# Distribution\ntotal = len(reviews)\npos_pct = len(positive_reviews) / total * 100\nneg_pct = len(negative_reviews) / total * 100\nprint(f\"\\nDistribution: {pos_pct:.0f}% positive, {neg_pct:.0f}% negative\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Brand Monitoring at Nike",
        content: `**Nike** uses sentiment analysis as a core part of their brand monitoring strategy, processing millions of social media posts, reviews, and news articles every day to understand public perception in real-time.

**The System:**
Nike's marketing intelligence team runs a sentiment analysis pipeline that monitors:
- **Twitter/X** — 50,000+ daily mentions of Nike, Nike products, and athlete endorsers
- **Instagram** — Comments on Nike's posts and user-generated content with Nike hashtags
- **Reddit** — Discussions in r/sneakers, r/running, and sports subreddits
- **Product Reviews** — Across Nike.com, Foot Locker, Amazon, and other retailers
- **News Articles** — Media coverage of Nike campaigns, controversies, and partnerships

**Real Use Cases:**

1. **Product Launch Monitoring** — When Nike drops a new Air Max, sentiment analysis tracks real-time reactions. Within hours, they know:
   - 78% love the design
   - 15% think it's overpriced
   - 7% neutral
   If negative sentiment spikes unexpectedly, the marketing team is alerted immediately.

2. **Crisis Management** — When a controversial ad campaign launches, sentiment analysis provides minute-by-minute tracking. During the Colin Kaepernick campaign, Nike saw initial negative sentiment spike to 40%, but within days positive sentiment grew to 65% — data that helped them decide to stay the course.

3. **Athlete Partnership ROI** — Sentiment analysis measures the impact of athlete endorsements. After LeBron James wears new Nike shoes in a game, the system measures how public sentiment toward that shoe line changes.

4. **Competitive Intelligence** — Nike monitors sentiment about Adidas, New Balance, and other competitors. If a competitor's product gets negative reviews for durability, Nike's product team uses that insight.

**Technical Stack:**
- **Data Collection** — APIs for social media platforms, web scrapers for reviews
- **Preprocessing** — Handle slang, emojis, multilingual text (Nike operates in 190+ countries)
- **Model** — Fine-tuned BERT model trained on 2 million labeled brand-related texts
- **Aspect-Based Analysis** — Separate sentiment for design, comfort, price, durability, style
- **Dashboard** — Real-time sentiment trends displayed for brand managers worldwide

**Impact:** Sentiment analysis helps Nike make data-driven decisions on product design, marketing campaigns, pricing strategies, and athlete partnerships — protecting and growing a brand valued at over $30 billion.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "nlp-sentiment-q1",
          question:
            "Why is sarcasm particularly challenging for sentiment analysis?",
          options: [
            {
              id: "a",
              text: "Because sarcastic text is always written in uppercase",
            },
            {
              id: "b",
              text: "Because sarcasm uses positive words to express negative sentiment (or vice versa), requiring deep contextual understanding",
            },
            {
              id: "c",
              text: "Because sarcastic text contains more words than normal text",
            },
            {
              id: "d",
              text: "Sarcasm is not actually challenging for modern AI",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Sarcasm flips the literal meaning of words: 'Oh great, another Monday meeting' uses the positive word 'great' to express negative sentiment. A simple word-counting approach would classify this as positive. Only models with deep contextual understanding (like BERT) can begin to detect sarcasm by understanding the broader context and patterns.",
        },
        {
          id: "nlp-sentiment-q2",
          question:
            "What is 'aspect-based' sentiment analysis?",
          options: [
            {
              id: "a",
              text: "Analyzing sentiment in only one language",
            },
            {
              id: "b",
              text: "Analyzing sentiment for specific features or aspects of a product separately, rather than the whole text",
            },
            {
              id: "c",
              text: "Using multiple AI models at the same time",
            },
            {
              id: "d",
              text: "Analyzing sentiment only in the first sentence of a review",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Aspect-based sentiment analysis identifies specific features mentioned in text and determines sentiment for each one independently. For example, a restaurant review might say 'The food was excellent but the service was slow' — aspect-based analysis correctly assigns positive sentiment to 'food' and negative sentiment to 'service', rather than averaging to neutral.",
        },
        {
          id: "nlp-sentiment-q3",
          question:
            "Which approach to sentiment analysis handles context and negation best?",
          options: [
            {
              id: "a",
              text: "Rule-based (counting positive and negative words)",
            },
            {
              id: "b",
              text: "Random guessing",
            },
            {
              id: "c",
              text: "Deep learning with pre-trained Transformers like BERT",
            },
            {
              id: "d",
              text: "Simple keyword matching",
            },
          ],
          correctOptionId: "c",
          explanation:
            "Pre-trained Transformer models like BERT understand context deeply because they were trained on billions of words. They can correctly interpret 'not bad at all' as positive (despite 'bad'), 'could have been better' as negative (despite no negative words), and even sarcasm in many cases. Rule-based and keyword approaches fail at these nuances.",
        },
      ],
    },
  },
];
