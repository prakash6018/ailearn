import type { Topic } from "@/types/module";

export const productionAiTopics: Topic[] = [
  {
    slug: "system-design",
    title: "AI System Design Patterns",
    order: 1,
    sections: [
      {
        type: "explanation",
        title: "Common Patterns for Production AI Systems",
        content: "Building a production AI system is not just about training a good model — it is about designing a complete system where the model is just one component among many.\n\n**Key design patterns:**\n\n1. **Microservices Architecture** — Break your system into small, independent services. The recommendation service, the search service, and the user profile service each run separately. If one fails, the others keep working.\n\n2. **Model-as-a-Service** — Wrap each ML model in its own API endpoint. This lets you update, scale, and monitor models independently.\n\n3. **Feature Gateway** — A central service that computes and serves features to all models. This prevents duplication and ensures consistency.\n\n4. **Ensemble Pattern** — Combine predictions from multiple models for better accuracy. Netflix uses dozens of models that each vote on what to recommend.\n\n5. **Fallback Pattern** — Always have a backup. If the ML model fails or is too slow, fall back to a simpler rule-based system. A recommendation engine might fall back to \"most popular items\" if the personalization model is down.\n\n6. **Online/Offline Split** — Heavy computation (training, batch feature generation) happens offline. Light computation (inference, real-time features) happens online. This keeps response times fast.\n\n7. **Event-Driven Architecture** — Use events (like Kafka messages) to trigger model updates, feature recomputation, and alerts instead of polling or cron jobs.\n\nThe best AI systems are designed for failure — because in production, things WILL go wrong.",
      },
      {
        type: "daily-example",
        title: "Designing a Kitchen (Workflow Design)",
        content: "Designing an AI system is like designing a professional kitchen:\n\n**The Kitchen Layout (System Architecture):**\n- Each station has a specific job: prep station, grill station, pastry station (microservices)\n- A head chef coordinates orders between stations (orchestration service)\n- If the grill station is overwhelmed, the prep station does not stop working (fault isolation)\n\n**The Order Flow (Request Pipeline):**\n1. Customer places an order (user request arrives)\n2. The host writes it on a ticket (request is logged)\n3. Head chef reads the ticket and assigns tasks (request router)\n4. Multiple stations work in parallel: salad, entree, dessert (parallel model inference)\n5. Food runner brings everything to the table at once (response aggregation)\n\n**Handling Problems (Failure Patterns):**\n- If the grill breaks, serve pan-seared instead (fallback pattern)\n- If an ingredient runs out, use a substitute (graceful degradation)\n- The dishwasher runs continuously in the background (async background jobs)\n- Health inspectors check the kitchen regularly (monitoring and alerting)\n\n**Scaling the Kitchen:**\n- Busy night? Open a second prep station (horizontal scaling)\n- Get a bigger oven? (vertical scaling)\n- Pre-make sauces in the morning (offline batch processing)\n- Cook steaks to order (real-time inference)\n\nA well-designed kitchen can serve 500 dinners per night. A well-designed AI system can serve 500 million predictions per day. The principles are the same.",
      },
      {
        type: "diagram",
        title: "Microservices AI Architecture",
        content: "How a production AI system is structured with independent services",
        metadata: {
          mermaidCode: "graph TD\n    CLIENT[\"Client App\"] --> GW[\"API Gateway\"]\n    GW --> AUTH[\"Auth Service\"]\n    GW --> SEARCH[\"Search Service\"]\n    GW --> REC[\"Recommendation Service\"]\n    GW --> RANK[\"Ranking Service\"]\n    SEARCH --> FM[\"Feature Gateway\"]\n    REC --> FM\n    RANK --> FM\n    FM --> FS[\"Feature Store\"]\n    FM --> CACHE[\"Redis Cache\"]\n    REC --> MODEL1[\"Collab Filter Model\"]\n    REC --> MODEL2[\"Content Model\"]\n    MODEL1 --> ENS[\"Ensemble\"]\n    MODEL2 --> ENS\n    ENS --> FALLBACK{\"Model Healthy?\"}\n    FALLBACK -->|Yes| RESPONSE[\"ML Response\"]\n    FALLBACK -->|No| RULES[\"Rule-based Fallback\"]\n    style GW fill:#fefce8,stroke:#eab308\n    style FM fill:#f5f3ff,stroke:#8b5cf6\n    style REC fill:#eff6ff,stroke:#3b82f6\n    style ENS fill:#f0fdf4,stroke:#22c55e\n    style FALLBACK fill:#fef2f2,stroke:#ef4444\n    style RULES fill:#fef2f2,stroke:#ef4444",
          caption: "Client requests flow through an API gateway to specialized services. ML services pull features from a central gateway and use ensemble models with fallback strategies.",
        },
      },
      {
        type: "code-example",
        title: "AI System Design in Code",
        content: "Here is pseudocode showing how a recommendation system might be structured as microservices with fallback patterns:",
        metadata: {
          language: "python",
          code: "from typing import List, Optional\nimport time\nimport random\n\n# === FEATURE GATEWAY ===\nclass FeatureGateway:\n    \"\"\"Central service that provides features to all models\"\"\"\n\n    def __init__(self):\n        self.cache = {}  # Redis in production\n\n    def get_user_features(self, user_id: str) -> dict:\n        # Check cache first (fast path)\n        if user_id in self.cache:\n            return self.cache[user_id]\n\n        # Compute features (slow path)\n        features = {\n            \"user_id\": user_id,\n            \"total_purchases\": random.randint(1, 100),\n            \"avg_session_min\": round(random.uniform(5, 60), 1),\n            \"favorite_category\": random.choice([\"electronics\", \"books\", \"clothing\"]),\n            \"days_since_last_visit\": random.randint(0, 30)\n        }\n        self.cache[user_id] = features\n        return features\n\n\n# === ML MODELS ===\nclass CollaborativeFilterModel:\n    \"\"\"Recommends based on similar users' behavior\"\"\"\n    def predict(self, features: dict) -> List[str]:\n        # In reality, this would be a trained model\n        return [\"item_\" + str(i) for i in random.sample(range(1000), 5)]\n\nclass ContentBasedModel:\n    \"\"\"Recommends based on item attributes\"\"\"\n    def predict(self, features: dict) -> List[str]:\n        return [\"item_\" + str(i) for i in random.sample(range(1000), 5)]\n\n\n# === ENSEMBLE ===\nclass EnsembleRecommender:\n    \"\"\"Combines predictions from multiple models\"\"\"\n\n    def __init__(self):\n        self.collab_model = CollaborativeFilterModel()\n        self.content_model = ContentBasedModel()\n\n    def recommend(self, features: dict, n_items: int = 10) -> List[str]:\n        collab_recs = self.collab_model.predict(features)\n        content_recs = self.content_model.predict(features)\n\n        # Interleave recommendations from both models\n        combined = []\n        for c, t in zip(collab_recs, content_recs):\n            if c not in combined:\n                combined.append(c)\n            if t not in combined:\n                combined.append(t)\n\n        return combined[:n_items]\n\n\n# === RECOMMENDATION SERVICE (with fallback) ===\nclass RecommendationService:\n    \"\"\"Production service with caching, fallback, and monitoring\"\"\"\n\n    def __init__(self):\n        self.feature_gateway = FeatureGateway()\n        self.ensemble = EnsembleRecommender()\n        self.popular_items = [\"item_1\", \"item_2\", \"item_3\"]  # fallback\n\n    def get_recommendations(self, user_id: str) -> dict:\n        start_time = time.time()\n\n        try:\n            # Get features\n            features = self.feature_gateway.get_user_features(user_id)\n\n            # Get ML recommendations\n            items = self.ensemble.recommend(features)\n            source = \"ml_ensemble\"\n\n        except Exception as e:\n            # FALLBACK: Return popular items if ML fails\n            print(\"ML failed, using fallback: \" + str(e))\n            items = self.popular_items\n            source = \"fallback_popular\"\n\n        latency_ms = (time.time() - start_time) * 1000\n\n        return {\n            \"user_id\": user_id,\n            \"recommendations\": items,\n            \"source\": source,\n            \"latency_ms\": round(latency_ms, 2)\n        }\n\n\n# === RUN THE SYSTEM ===\nservice = RecommendationService()\n\nfor user in [\"user_1\", \"user_2\", \"user_3\"]:\n    result = service.get_recommendations(user)\n    print(\n        \"User: \" + result[\"user_id\"]\n        + \" | Source: \" + result[\"source\"]\n        + \" | Items: \" + str(len(result[\"recommendations\"]))\n        + \" | Latency: \" + str(result[\"latency_ms\"]) + \"ms\"\n    )",
          filename: "ai_system_design.py",
        },
      },
      {
        type: "exercise",
        title: "Design an ML System",
        content: "Practice end-to-end AI system design",
        metadata: {
          prompt: "Design a complete AI system for a food delivery app's estimated delivery time (ETA) feature. Include: (1) What microservices would you need? (2) What features would the ML model use? (3) How would you handle model failures? (4) Draw out the request flow from when a user opens the app to when they see the ETA. Write pseudocode for the main service.",
          hints: [
            "Services needed: ETA service, driver location service, restaurant prep time service, traffic service, feature store",
            "Features: distance, current traffic, restaurant prep history, driver speed history, time of day, weather",
            "Fallback: if ML model fails, use simple distance/speed calculation or historical average",
            "Consider caching ETAs that were recently computed for nearby locations",
          ],
          sampleSolution: "import time\nfrom typing import Optional\n\nclass ETAService:\n    \"\"\"Main ETA prediction service with fallback\"\"\"\n\n    def __init__(self):\n        self.ml_model = ETAModel()\n        self.feature_store = FeatureStore()\n        self.cache = {}  # location-based cache\n\n    def predict_eta(self, restaurant_id, user_lat, user_lng):\n        # Check cache first\n        cache_key = restaurant_id + \"_\" + str(round(user_lat, 3))\n        if cache_key in self.cache:\n            cached = self.cache[cache_key]\n            if time.time() - cached[\"timestamp\"] < 300:  # 5 min cache\n                return {\"eta_minutes\": cached[\"eta\"], \"source\": \"cache\"}\n\n        try:\n            # Get features from multiple services\n            features = {\n                \"distance_km\": self.feature_store.get_distance(restaurant_id, user_lat, user_lng),\n                \"restaurant_prep_avg_min\": self.feature_store.get_prep_time(restaurant_id),\n                \"traffic_multiplier\": self.feature_store.get_traffic(user_lat, user_lng),\n                \"hour_of_day\": time.localtime().tm_hour,\n                \"available_drivers\": self.feature_store.get_driver_count(restaurant_id),\n            }\n\n            eta = self.ml_model.predict(features)\n            source = \"ml_model\"\n\n        except Exception as e:\n            # Fallback: simple distance-based calculation\n            distance = 5.0  # default estimate\n            eta = distance * 4 + 15  # 4 min/km + 15 min prep\n            source = \"fallback_rule\"\n\n        self.cache[cache_key] = {\"eta\": eta, \"timestamp\": time.time()}\n        return {\"eta_minutes\": round(eta), \"source\": source}\n\n# Request flow:\n# 1. User opens app -> API Gateway\n# 2. Gateway -> ETA Service\n# 3. ETA Service -> Feature Store (distance, traffic, prep time)\n# 4. Feature Store -> ML Model\n# 5. ML Model -> ETA prediction\n# 6. ETA Service -> Cache result\n# 7. Response -> User sees \"Estimated 35 min\"",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Netflix Recommendation Architecture",
        content: "**Netflix** has one of the most sophisticated AI architectures in the world, serving personalized recommendations to 250+ million subscribers:\n\n- **Microservices at Scale** — Netflix runs over 1,000 microservices. The recommendation system alone involves dozens of independent services for candidate generation, ranking, filtering, and serving.\n- **Two-Phase Design** — Recommendations happen in two phases: (1) **Offline**: heavy models run nightly to generate candidate lists for each user. (2) **Online**: lightweight models re-rank candidates in real time based on what you just watched.\n- **Ensemble of Models** — Netflix combines collaborative filtering (\"users like you watched...\"), content-based (\"because you watched a thriller...\"), and contextual models (\"it's Friday night, time for a movie\"). Each model votes, and the ensemble combines them.\n- **Fallback Strategy** — If personalization fails for a new user or during an outage, Netflix falls back to trending content, top 10 lists, and editor picks. You always see something relevant.\n- **Feature Gateway** — A centralized feature platform computes and serves hundreds of features: user taste profiles, content embeddings, engagement signals, and context (device, time, day).\n- **Chaos Engineering** — Netflix deliberately breaks parts of their system (Netflix's Chaos Monkey) to verify that fallback patterns work. They test failure before it happens.\n\nThe simple patterns you just learned — microservices, ensembles, fallbacks, feature gateways — are exactly what Netflix uses. They just run them at 250 million user scale.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "prod-design-q1",
          question: "Why is the fallback pattern important in production AI systems?",
          options: [
            { id: "a", text: "It is not important — ML models never fail" },
            { id: "b", text: "It ensures the system still provides value when the ML model fails or is too slow" },
            { id: "c", text: "It makes models train faster" },
            { id: "d", text: "It is only needed for testing, not production" },
          ],
          correctOptionId: "b",
          explanation: "In production, ML models can fail, return bad predictions, or respond too slowly. A fallback (like rule-based logic or popular items) ensures users still get a reasonable experience. Netflix, Uber, and Google all use fallback patterns extensively.",
        },
        {
          id: "prod-design-q2",
          question: "What is the benefit of a microservices architecture for AI systems?",
          options: [
            { id: "a", text: "It makes code easier to write" },
            { id: "b", text: "Each service can be developed, deployed, scaled, and updated independently" },
            { id: "c", text: "It eliminates the need for monitoring" },
            { id: "d", text: "It makes the system run on fewer servers" },
          ],
          correctOptionId: "b",
          explanation: "Microservices let you update the recommendation model without touching the search service. You can scale the ranking service independently during peak hours. If one service fails, others keep running. This independence is critical for production reliability.",
        },
        {
          id: "prod-design-q3",
          question: "What is the purpose of a feature gateway in an AI architecture?",
          options: [
            { id: "a", text: "To block unauthorized API requests" },
            { id: "b", text: "To provide a central service that computes and serves features consistently to all ML models" },
            { id: "c", text: "To store trained model weights" },
            { id: "d", text: "To route user requests to the correct service" },
          ],
          correctOptionId: "b",
          explanation: "A feature gateway is a centralized service that ensures all models get features computed the same way. Without it, different models might calculate the same feature differently, leading to inconsistencies and bugs that are extremely hard to debug.",
        },
      ],
    },
  },
  {
    slug: "scaling-ai",
    title: "Scaling AI Systems",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "Scaling AI: From Prototype to Production",
        content: "Scaling AI means making your system handle more data, more users, and more models without falling over. What works on your laptop with 1,000 rows breaks spectacularly with 1 billion rows.\n\n**Two types of scaling:**\n\n- **Vertical Scaling (Scale Up)** — Get a bigger machine. More RAM, faster GPU, more CPU cores. Simple but has limits — eventually you cannot buy a bigger machine.\n- **Horizontal Scaling (Scale Out)** — Add more machines. Distribute the work across a cluster of computers. More complex but virtually unlimited.\n\n**Scaling challenges specific to AI:**\n\n1. **Data Scale** — Training on terabytes of data does not fit in memory. You need distributed storage (like HDFS or S3) and distributed computing (like Spark or Dask).\n\n2. **Training Scale** — Large models take weeks to train on a single GPU. Distributed training splits the work across 8, 64, or even 1,024 GPUs working in parallel.\n\n3. **Serving Scale** — When millions of users send requests simultaneously, a single model server is not enough. You need load balancing, auto-scaling, and caching.\n\n4. **Feature Scale** — Computing features for millions of users in real time requires distributed feature stores and aggressive caching.\n\n**Key tools for scaling:**\n- **Kubernetes** — Automatically manages, scales, and heals containerized services\n- **Ray** — Distributed computing framework designed for ML workloads\n- **Apache Spark** — Distributed data processing for large-scale ETL and feature engineering\n- **Distributed training** — PyTorch DDP, Horovod, or DeepSpeed for multi-GPU training",
      },
      {
        type: "daily-example",
        title: "Scaling a Restaurant Chain",
        content: "Scaling an AI system is like growing a single restaurant into a nationwide chain:\n\n**Stage 1: The Single Restaurant (Prototype)**\n- One chef, one kitchen, 50 customers per day\n- The chef knows every recipe by heart\n- This is your laptop with a Jupyter notebook\n\n**Stage 2: Vertical Scaling (Bigger Kitchen)**\n- Renovate: bigger kitchen, industrial oven, walk-in fridge\n- Same location, but can now serve 200 customers per day\n- This is getting a bigger server with more RAM and a GPU\n- Limit: there is only so big the kitchen can get\n\n**Stage 3: Horizontal Scaling (Open More Locations)**\n- Open 10 restaurants across the city\n- Each location runs the same menu independently\n- A central kitchen preps sauces and ingredients (centralized feature computation)\n- A reservation system routes customers to the nearest location (load balancer)\n- This is deploying your model across multiple servers\n\n**Stage 4: National Chain (Massive Scale)**\n- 1,000 locations across the country\n- Regional distribution centers supply ingredients (distributed data storage)\n- Standardized training program ensures consistent quality (model registry)\n- Central headquarters monitors food quality at every location (monitoring)\n- Some locations test new menu items first (canary deployment)\n\n**The Scaling Challenges:**\n- Keeping quality consistent across all locations (model reproducibility)\n- Managing supply chains at scale (data pipelines)\n- Adapting menus to local tastes while maintaining brand (model personalization)\n- Handling rush hour without long wait times (auto-scaling)",
      },
      {
        type: "diagram",
        title: "Scaled AI Architecture",
        content: "How an AI system scales across multiple servers and GPUs",
        metadata: {
          mermaidCode: "graph TD\n    USERS[\"Millions of Users\"] --> LB[\"Load Balancer\"]\n    LB --> S1[\"Server Pod 1\"]\n    LB --> S2[\"Server Pod 2\"]\n    LB --> S3[\"Server Pod ...N\"]\n    S1 --> CACHE[\"Distributed Cache\"]\n    S2 --> CACHE\n    S3 --> CACHE\n    CACHE --> FS[\"Feature Store Cluster\"]\n    K8S[\"Kubernetes\"] --> S1\n    K8S --> S2\n    K8S --> S3\n    K8S --> AUTO[\"Auto-Scaler\"]\n    AUTO --> |\"High Load\"| SCALE[\"Add More Pods\"]\n    TRAIN[\"Training Cluster\"]\n    GPU1[\"GPU Node 1\"] --> TRAIN\n    GPU2[\"GPU Node 2\"] --> TRAIN\n    GPU3[\"GPU Node 3\"] --> TRAIN\n    TRAIN --> REG[\"Model Registry\"]\n    REG --> S1\n    REG --> S2\n    REG --> S3\n    style LB fill:#fefce8,stroke:#eab308\n    style K8S fill:#eff6ff,stroke:#3b82f6\n    style TRAIN fill:#f5f3ff,stroke:#8b5cf6\n    style AUTO fill:#f0fdf4,stroke:#22c55e\n    style CACHE fill:#fef2f2,stroke:#ef4444",
          caption: "Kubernetes manages serving pods with auto-scaling. A distributed training cluster produces models that are deployed across all serving pods via the model registry.",
        },
      },
      {
        type: "code-example",
        title: "Distributed Training Concepts",
        content: "Here is how distributed training works across multiple GPUs using PyTorch's DistributedDataParallel:",
        metadata: {
          language: "python",
          code: "import torch\nimport torch.nn as nn\nimport torch.distributed as dist\nfrom torch.nn.parallel import DistributedDataParallel as DDP\nfrom torch.utils.data import DataLoader, DistributedSampler\nimport os\n\n# === DISTRIBUTED TRAINING SETUP ===\ndef setup_distributed(rank, world_size):\n    \"\"\"\n    Initialize distributed training.\n    rank: ID of this GPU (0, 1, 2, ...)\n    world_size: total number of GPUs\n    \"\"\"\n    os.environ[\"MASTER_ADDR\"] = \"localhost\"\n    os.environ[\"MASTER_PORT\"] = \"12355\"\n    dist.init_process_group(\"nccl\", rank=rank, world_size=world_size)\n\ndef cleanup():\n    dist.destroy_process_group()\n\n\n# === THE MODEL ===\nclass SimpleModel(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.layers = nn.Sequential(\n            nn.Linear(784, 256),\n            nn.ReLU(),\n            nn.Linear(256, 128),\n            nn.ReLU(),\n            nn.Linear(128, 10)\n        )\n\n    def forward(self, x):\n        return self.layers(x)\n\n\n# === DISTRIBUTED TRAINING FUNCTION ===\ndef train_distributed(rank, world_size, dataset, epochs=10):\n    \"\"\"Train on a single GPU as part of a distributed cluster\"\"\"\n    setup_distributed(rank, world_size)\n\n    # Each GPU gets its own copy of the model\n    model = SimpleModel().to(rank)\n    model = DDP(model, device_ids=[rank])  # Wrap with DDP\n\n    # Each GPU gets a different subset of the data\n    sampler = DistributedSampler(dataset, num_replicas=world_size, rank=rank)\n    dataloader = DataLoader(dataset, batch_size=64, sampler=sampler)\n\n    optimizer = torch.optim.Adam(model.parameters(), lr=0.001)\n    loss_fn = nn.CrossEntropyLoss()\n\n    for epoch in range(epochs):\n        sampler.set_epoch(epoch)  # Shuffle differently each epoch\n        total_loss = 0\n\n        for batch_x, batch_y in dataloader:\n            batch_x = batch_x.to(rank)\n            batch_y = batch_y.to(rank)\n\n            # Forward pass (same as single GPU)\n            predictions = model(batch_x)\n            loss = loss_fn(predictions, batch_y)\n\n            # Backward pass (DDP automatically syncs gradients across GPUs)\n            optimizer.zero_grad()\n            loss.backward()\n            optimizer.step()  # All GPUs update with averaged gradients\n\n            total_loss += loss.item()\n\n        if rank == 0:  # Only print from the main GPU\n            print(\"Epoch \" + str(epoch + 1) + \" | Loss: \" + str(round(total_loss, 4)))\n\n    cleanup()\n\n\n# === LAUNCH DISTRIBUTED TRAINING ===\n# In production, you would run this across multiple GPU nodes:\n# torchrun --nproc_per_node=4 train.py\n#\n# This splits training across 4 GPUs:\n# - Each GPU processes 1/4 of each batch\n# - Gradients are averaged across all GPUs\n# - Training is ~4x faster than single GPU\n\nprint(\"Distributed Training Concept\")\nprint(\"- 1 GPU:  100% of data, 1x speed\")\nprint(\"- 4 GPUs: 25% of data each, ~3.5x speed\")\nprint(\"- 8 GPUs: 12.5% of data each, ~7x speed\")\nprint(\"Note: Scaling is not perfectly linear due to communication overhead\")",
          filename: "distributed_training.py",
        },
      },
      {
        type: "exercise",
        title: "Design for Scale",
        content: "Practice designing systems that handle massive scale",
        metadata: {
          prompt: "Design a scalable ML serving system that can handle 100,000 prediction requests per second for a real-time ad ranking model. Address: (1) How would you distribute the serving load? (2) What caching strategy would you use? (3) How would you handle traffic spikes (e.g., Super Bowl ad traffic)? (4) What is your latency budget breakdown? Write pseudocode for the auto-scaling logic.",
          hints: [
            "At 100K req/s, if each server handles 1K req/s, you need at least 100 servers",
            "Cache predictions for the same user+ad combinations (they repeat frequently)",
            "Auto-scaling should monitor CPU and request queue length to add/remove servers",
            "Latency budget: ~10ms total. Split: 2ms network, 3ms feature lookup, 5ms inference",
          ],
          sampleSolution: "import time\nfrom typing import List\n\nclass AutoScaler:\n    \"\"\"Manages server fleet for ML serving at scale\"\"\"\n\n    def __init__(self, min_servers=10, max_servers=500, target_cpu=70):\n        self.min_servers = min_servers\n        self.max_servers = max_servers\n        self.target_cpu = target_cpu\n        self.current_servers = min_servers\n\n    def evaluate(self, current_rps, avg_cpu_percent, avg_latency_ms):\n        \"\"\"Decide whether to scale up, down, or stay\"\"\"\n        action = \"none\"\n        new_count = self.current_servers\n\n        # Scale UP conditions\n        if avg_cpu_percent > 80 or avg_latency_ms > 8:\n            scale_factor = max(avg_cpu_percent / self.target_cpu, 1.5)\n            new_count = min(int(self.current_servers * scale_factor), self.max_servers)\n            action = \"scale_up\"\n\n        # Scale DOWN conditions\n        elif avg_cpu_percent < 30 and avg_latency_ms < 3:\n            new_count = max(int(self.current_servers * 0.7), self.min_servers)\n            action = \"scale_down\"\n\n        self.current_servers = new_count\n        return {\n            \"action\": action,\n            \"servers\": new_count,\n            \"capacity_rps\": new_count * 1000,\n            \"headroom_percent\": round((1 - current_rps / (new_count * 1000)) * 100)\n        }\n\n# Latency budget (10ms total)\nLATENCY_BUDGET = {\n    \"network_overhead\": 2,\n    \"feature_cache_lookup\": 1,\n    \"feature_store_miss\": 3,\n    \"model_inference\": 4,\n    \"response_serialization\": 0.5\n}\nprint(\"Total budget: \" + str(sum(LATENCY_BUDGET.values())) + \"ms\")\n\n# Simulate auto-scaling during Super Bowl\nscaler = AutoScaler()\ntraffic = [10000, 50000, 100000, 150000, 100000, 30000]\nfor rps in traffic:\n    result = scaler.evaluate(rps, avg_cpu_percent=rps/1500, avg_latency_ms=rps/20000)\n    print(\"RPS: \" + str(rps) + \" -> \" + result[\"action\"] + \" to \" + str(result[\"servers\"]) + \" servers\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Google Search at Scale",
        content: "**Google Search** is the ultimate example of AI at scale, processing over **8.5 billion searches per day**:\n\n- **Serving Scale** — Every search query triggers dozens of ML models: query understanding, document retrieval, ranking, snippet generation, spelling correction, and ad ranking. All of this happens in under 200 milliseconds.\n- **Distributed Training** — Google trains models on clusters of thousands of TPUs (Tensor Processing Units). Their largest models use over 6,000 TPU chips training in parallel, reducing training time from months to days.\n- **Caching** — Popular queries and their results are cached aggressively. When millions of people search for the same breaking news, the cache handles most requests without running the full ML pipeline.\n- **Sharding** — The web index (hundreds of billions of pages) is split across thousands of machines. Each machine handles a portion of the index, and results are merged together.\n- **Auto-scaling** — Google's infrastructure automatically adjusts to traffic patterns. Monday morning sees more searches than Sunday night. Major events (elections, sports) cause spikes that auto-scaling handles without human intervention.\n- **Efficiency** — At Google's scale, a 1% efficiency improvement saves millions of dollars in compute costs. They invest heavily in model optimization, quantization, and hardware-software co-design.\n\nThe scaling principles you learned — horizontal scaling, caching, auto-scaling, distributed training — are the same ones Google uses. The difference is the number of zeros at the end of the numbers.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "prod-scaling-q1",
          question: "What is the difference between vertical and horizontal scaling?",
          options: [
            { id: "a", text: "Vertical means more servers; horizontal means bigger servers" },
            { id: "b", text: "Vertical means a bigger/faster machine; horizontal means more machines working together" },
            { id: "c", text: "They are the same thing" },
            { id: "d", text: "Vertical scaling is for data; horizontal scaling is for models" },
          ],
          correctOptionId: "b",
          explanation: "Vertical scaling (scale up) means getting a more powerful single machine — more RAM, faster CPU, bigger GPU. Horizontal scaling (scale out) means adding more machines. Horizontal scaling is preferred for production because it has no upper limit and provides fault tolerance.",
        },
        {
          id: "prod-scaling-q2",
          question: "Why is distributed training needed for large AI models?",
          options: [
            { id: "a", text: "A single GPU cannot hold the entire model and dataset in memory, and training would take too long" },
            { id: "b", text: "Distributed training is only used for academic research" },
            { id: "c", text: "It is cheaper to use many small GPUs than one big GPU" },
            { id: "d", text: "Distributed training always produces better models" },
          ],
          correctOptionId: "a",
          explanation: "Large models (like GPT or BERT) and large datasets simply do not fit on a single GPU. Distributed training splits the work across multiple GPUs, processing different data subsets in parallel and synchronizing gradients. This makes training feasible and much faster.",
        },
        {
          id: "prod-scaling-q3",
          question: "Why is caching important for ML serving at scale?",
          options: [
            { id: "a", text: "It improves model accuracy" },
            { id: "b", text: "It reduces latency and server load by reusing predictions for repeated or similar requests" },
            { id: "c", text: "It is only useful for batch processing" },
            { id: "d", text: "Caching should be avoided because predictions should always be fresh" },
          ],
          correctOptionId: "b",
          explanation: "At scale, many requests are identical or very similar. Caching predictions for common inputs dramatically reduces latency (cache lookup takes microseconds vs. milliseconds for model inference) and reduces server load, allowing you to handle much more traffic with fewer servers.",
        },
      ],
    },
  },
  {
    slug: "cost-optimization",
    title: "Cost Optimization for AI",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "Managing the Cost of AI",
        content: "AI is expensive. GPUs cost thousands of dollars per month, training large models can cost millions, and serving predictions at scale adds up fast. Cost optimization is about getting the most value from every dollar spent on AI infrastructure.\n\n**Where the money goes:**\n\n1. **GPU Compute** — Training and inference on GPUs is the biggest cost. A single A100 GPU costs ~$3/hour on cloud. Training a large model for a week on 8 GPUs: ~$4,000.\n2. **Storage** — Storing training data, model artifacts, and feature stores. Petabytes of data at $23/TB/month adds up.\n3. **Serving Infrastructure** — Running model servers 24/7 to handle prediction requests. More traffic = more servers = more cost.\n4. **Data Processing** — ETL pipelines, feature engineering, and data validation all consume compute.\n\n**Cost optimization strategies:**\n\n- **Model Compression** — Make models smaller without losing much accuracy. A 1GB model that is 95% accurate might compress to 100MB at 93% accurate — a 10x cost reduction for a 2% accuracy trade-off.\n- **Quantization** — Convert model weights from 32-bit floats to 8-bit integers. This makes inference 2-4x faster and uses 4x less memory.\n- **Distillation** — Train a small \"student\" model to mimic a large \"teacher\" model. The student is cheaper to run but nearly as accurate.\n- **Spot/Preemptible Instances** — Use discounted cloud instances for training (up to 90% cheaper). The catch: they can be interrupted.\n- **Right-sizing** — Do not use a V100 GPU when a CPU can handle the workload. Match hardware to the actual requirements.\n- **Caching** — Avoid recomputing predictions that have already been made.",
      },
      {
        type: "daily-example",
        title: "Managing a Household Budget",
        content: "Cost optimization for AI is like managing a household budget wisely:\n\n**Know Where Your Money Goes (Cost Visibility):**\n- Track every expense: rent, groceries, utilities (GPU, storage, compute)\n- You cannot optimize what you do not measure\n- Create a budget dashboard showing spend by category\n\n**Big Savings on Big Expenses (GPU Optimization):**\n- Rent is your biggest expense = GPU compute is your biggest AI cost\n- Moving to a smaller apartment saves more than skipping coffee (optimizing GPU usage saves more than reducing logging)\n- Negotiate rent = use spot instances and reserved capacity\n\n**Buy Smart, Not Less (Model Compression):**\n- Generic brand cereal tastes 95% as good at 50% the price = compressed model is 95% as accurate at 50% the cost\n- Buying in bulk saves money = batch inference is cheaper than real-time for non-urgent tasks\n- Meal prepping on Sunday saves daily cooking costs = precomputing features saves real-time compute\n\n**Avoid Waste (Efficiency):**\n- Do not leave lights on in empty rooms = shut down idle GPU instances\n- Do not buy a sports car for grocery runs = do not use A100 GPUs for simple logistic regression\n- Fix that dripping faucet = fix memory leaks and inefficient data loading\n\n**The 80/20 Rule:**\n- 20% of expenses cause 80% of your budget stress\n- 20% of AI infrastructure costs consume 80% of your budget\n- Focus optimization efforts on the biggest costs first",
      },
      {
        type: "diagram",
        title: "Cost Optimization Strategy Map",
        content: "Different strategies for reducing AI infrastructure costs",
        metadata: {
          mermaidCode: "graph TD\n    COST[\"AI Infrastructure Cost\"] --> TRAIN[\"Training Costs\"]\n    COST --> SERVE[\"Serving Costs\"]\n    COST --> STORE[\"Storage Costs\"]\n    TRAIN --> T1[\"Spot Instances -90%\"]\n    TRAIN --> T2[\"Mixed Precision -50%\"]\n    TRAIN --> T3[\"Early Stopping\"]\n    SERVE --> S1[\"Quantization -75%\"]\n    SERVE --> S2[\"Distillation -80%\"]\n    SERVE --> S3[\"Auto-scaling\"]\n    SERVE --> S4[\"Caching -40%\"]\n    STORE --> ST1[\"Data Lifecycle Policies\"]\n    STORE --> ST2[\"Compression\"]\n    STORE --> ST3[\"Tiered Storage\"]\n    style COST fill:#fef2f2,stroke:#ef4444\n    style TRAIN fill:#fefce8,stroke:#eab308\n    style SERVE fill:#eff6ff,stroke:#3b82f6\n    style STORE fill:#f0fdf4,stroke:#22c55e\n    style T1 fill:#f0fdf4,stroke:#22c55e\n    style S1 fill:#f0fdf4,stroke:#22c55e\n    style S2 fill:#f0fdf4,stroke:#22c55e",
          caption: "Cost optimization targets training, serving, and storage independently. The biggest savings typically come from model compression (quantization, distillation) and spot instances.",
        },
      },
      {
        type: "code-example",
        title: "Model Quantization for Cost Savings",
        content: "Quantization reduces model size and speeds up inference by converting 32-bit weights to 8-bit integers. Here is a practical example:",
        metadata: {
          language: "python",
          code: "import torch\nimport torch.nn as nn\nimport time\nimport sys\n\n# === ORIGINAL MODEL (32-bit float) ===\nclass LargeModel(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.layers = nn.Sequential(\n            nn.Linear(784, 512),\n            nn.ReLU(),\n            nn.Linear(512, 256),\n            nn.ReLU(),\n            nn.Linear(256, 128),\n            nn.ReLU(),\n            nn.Linear(128, 10)\n        )\n\n    def forward(self, x):\n        return self.layers(x)\n\n\ndef measure_model(model, name, input_data, n_runs=100):\n    \"\"\"Measure model size and inference speed\"\"\"\n    # Model size\n    param_size = sum(p.nelement() * p.element_size() for p in model.parameters())\n    buffer_size = sum(b.nelement() * b.element_size() for b in model.buffers())\n    total_size_mb = (param_size + buffer_size) / (1024 * 1024)\n\n    # Inference speed\n    model.eval()\n    start = time.time()\n    with torch.no_grad():\n        for _ in range(n_runs):\n            _ = model(input_data)\n    avg_time_ms = (time.time() - start) / n_runs * 1000\n\n    print(name + \":\")\n    print(\"  Size: \" + str(round(total_size_mb, 2)) + \" MB\")\n    print(\"  Avg inference: \" + str(round(avg_time_ms, 2)) + \" ms\")\n    return total_size_mb, avg_time_ms\n\n\n# Create and measure original model\noriginal = LargeModel()\ninput_data = torch.randn(1, 784)\n\noriginal_size, original_time = measure_model(original, \"Original (FP32)\", input_data)\n\n# === QUANTIZED MODEL (8-bit integer) ===\n# Dynamic quantization: weights are quantized, activations quantized at runtime\nquantized = torch.quantization.quantize_dynamic(\n    original,\n    {nn.Linear},  # Quantize all Linear layers\n    dtype=torch.qint8\n)\n\nquant_size, quant_time = measure_model(quantized, \"Quantized (INT8)\", input_data)\n\n# === COMPARISON ===\nprint(\"\\n=== SAVINGS ===\")\nprint(\"Size reduction: \" + str(round((1 - quant_size / original_size) * 100, 1)) + \"%\")\nprint(\"Speed improvement: \" + str(round((1 - quant_time / original_time) * 100, 1)) + \"%\")\n\n# === COST CALCULATION ===\nprint(\"\\n=== COST IMPACT (at 100K requests/day) ===\")\nrequests_per_day = 100000\noriginal_gpu_hours = (original_time / 1000) * requests_per_day / 3600\nquant_gpu_hours = (quant_time / 1000) * requests_per_day / 3600\ngpu_cost_per_hour = 3.0  # A100 on cloud\n\nprint(\"Original: $\" + str(round(original_gpu_hours * gpu_cost_per_hour, 2)) + \"/day\")\nprint(\"Quantized: $\" + str(round(quant_gpu_hours * gpu_cost_per_hour, 2)) + \"/day\")\nprint(\"Monthly savings: $\" + str(round((original_gpu_hours - quant_gpu_hours) * gpu_cost_per_hour * 30, 2)))",
          filename: "model_quantization.py",
        },
      },
      {
        type: "exercise",
        title: "Calculate Infrastructure Costs",
        content: "Practice estimating and optimizing AI costs",
        metadata: {
          prompt: "You are building an AI startup with the following requirements: (1) Train a model weekly on 10TB of data, (2) Serve 1 million predictions per day with 50ms latency, (3) Store 6 months of training data and model artifacts. Calculate: the monthly cost using cloud GPU instances, identify the top 3 cost reduction strategies, and estimate how much each strategy would save. Use real cloud pricing estimates.",
          hints: [
            "Training: 10TB data needs a large instance. Estimate 8 hours per training run on 4x A100 GPUs ($12/hr per GPU)",
            "Serving: At 1M requests/day with 50ms latency, estimate how many servers you need. Consider CPU vs GPU serving.",
            "Storage: S3 costs ~$0.023/GB/month. 10TB * 6 months of data + model artifacts",
            "Spot instances can reduce training costs by 60-90%. Quantization can reduce serving instances by 50%.",
          ],
          sampleSolution: "# AI Infrastructure Cost Calculator\n\ndef calculate_monthly_costs():\n    print(\"=== MONTHLY AI INFRASTRUCTURE COSTS ===\")\n    print()\n\n    # TRAINING COSTS\n    gpus_per_run = 4\n    hours_per_run = 8\n    runs_per_month = 4  # weekly\n    gpu_cost_per_hour = 12.0  # A100 on-demand\n    training_cost = gpus_per_run * hours_per_run * runs_per_month * gpu_cost_per_hour\n    print(\"Training: $\" + str(int(training_cost)) + \"/month\")\n    print(\"  (\" + str(gpus_per_run) + \" A100s x \" + str(hours_per_run) + \"h x \" + str(runs_per_month) + \" runs)\")\n\n    # SERVING COSTS\n    requests_per_day = 1_000_000\n    avg_latency_ms = 10  # model inference time\n    requests_per_sec = requests_per_day / 86400  # ~12 req/s\n    capacity_per_server = 100  # req/s per server\n    servers_needed = max(3, int(requests_per_sec / capacity_per_server) + 1)\n    server_cost_per_month = 500  # GPU-equipped server\n    serving_cost = servers_needed * server_cost_per_month\n    print(\"\\nServing: $\" + str(int(serving_cost)) + \"/month\")\n    print(\"  (\" + str(servers_needed) + \" servers at $\" + str(server_cost_per_month) + \" each)\")\n\n    # STORAGE COSTS\n    data_tb = 10 * 6  # 6 months of 10TB\n    model_storage_gb = 50  # model artifacts\n    storage_cost_per_gb = 0.023\n    storage_cost = (data_tb * 1024 + model_storage_gb) * storage_cost_per_gb\n    print(\"\\nStorage: $\" + str(int(storage_cost)) + \"/month\")\n    print(\"  (\" + str(data_tb) + \"TB data + \" + str(model_storage_gb) + \"GB models)\")\n\n    total = training_cost + serving_cost + storage_cost\n    print(\"\\n\" + \"=\"*40)\n    print(\"TOTAL: $\" + str(int(total)) + \"/month\")\n\n    # OPTIMIZATION STRATEGIES\n    print(\"\\n=== TOP 3 COST REDUCTIONS ===\")\n    spot_savings = training_cost * 0.7\n    print(\"1. Spot instances for training: -$\" + str(int(spot_savings)) + \"/month (70% off)\")\n    quant_savings = serving_cost * 0.5\n    print(\"2. Quantized model serving: -$\" + str(int(quant_savings)) + \"/month (50% fewer servers)\")\n    tier_savings = storage_cost * 0.4\n    print(\"3. Tiered storage (cold for old data): -$\" + str(int(tier_savings)) + \"/month\")\n    print(\"\\nOptimized total: $\" + str(int(total - spot_savings - quant_savings - tier_savings)) + \"/month\")\n\ncalculate_monthly_costs()",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Startups vs Enterprise AI Budgets",
        content: "Cost optimization strategies differ dramatically between startups and large enterprises:\n\n**Startups (Budget: $1K-$50K/month):**\n- **Every dollar matters** — A startup might have $5K/month for all AI infrastructure. They cannot afford to waste compute.\n- **Smart model choices** — Use smaller, efficient models (distilled BERT instead of GPT-4). A 90% accurate model that costs $500/month beats a 95% accurate model that costs $50,000/month.\n- **Serverless** — Use pay-per-request services (AWS Lambda, Google Cloud Run) instead of always-on servers. Zero traffic = zero cost.\n- **Open-source** — Use free tools (MLflow, Airflow, PostgreSQL) instead of expensive managed services.\n- **Example**: A startup using a distilled BERT model on CPU instances with serverless serving might spend $2K/month to serve 100K users.\n\n**Enterprise (Budget: $1M-$100M/month):**\n- **Scale creates savings** — Reserved instances and custom hardware (Google's TPUs, Amazon's Inferentia chips) provide massive discounts at scale.\n- **In-house infrastructure** — Companies like Meta and Google build their own data centers because it is cheaper than cloud at their scale.\n- **Efficiency teams** — Dedicated teams whose only job is optimizing ML infrastructure costs. A 1% efficiency improvement at Google's scale saves tens of millions per year.\n- **Example**: Google spent an estimated $100 billion on AI infrastructure in 2024, making cost optimization a strategic priority at the highest level.\n\n**The Lesson:** Cost optimization is not optional at any scale. Startups optimize to survive. Enterprises optimize to maintain margins. The techniques (quantization, caching, right-sizing) are the same — the scale differs.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "prod-cost-q1",
          question: "What is model quantization and why does it save money?",
          options: [
            { id: "a", text: "Making the model larger for better accuracy" },
            { id: "b", text: "Converting model weights from 32-bit to 8-bit, reducing memory and speeding up inference" },
            { id: "c", text: "Removing layers from the model" },
            { id: "d", text: "Training the model for fewer epochs" },
          ],
          correctOptionId: "b",
          explanation: "Quantization converts model weights from 32-bit floating point to 8-bit integers. This makes the model ~4x smaller and 2-4x faster with minimal accuracy loss (typically less than 1%). Smaller, faster models need less GPU memory and fewer servers, directly reducing costs.",
        },
        {
          id: "prod-cost-q2",
          question: "What are spot/preemptible instances and when should you use them?",
          options: [
            { id: "a", text: "Premium instances that guarantee uptime" },
            { id: "b", text: "Discounted cloud instances that can be interrupted, best for training jobs that can be checkpointed" },
            { id: "c", text: "Free tier instances for small workloads" },
            { id: "d", text: "Instances reserved for a full year with no flexibility" },
          ],
          correctOptionId: "b",
          explanation: "Spot instances are heavily discounted (60-90% off) but can be reclaimed by the cloud provider with short notice. They are ideal for training jobs because you can save checkpoints and resume if interrupted. They are NOT suitable for serving (where interruptions affect users).",
        },
        {
          id: "prod-cost-q3",
          question: "What is model distillation?",
          options: [
            { id: "a", text: "Removing water from the training data" },
            { id: "b", text: "Training a small student model to mimic a large teacher model, achieving similar accuracy at lower cost" },
            { id: "c", text: "Compressing the training dataset" },
            { id: "d", text: "Running the model at a lower temperature setting" },
          ],
          correctOptionId: "b",
          explanation: "Knowledge distillation trains a smaller, cheaper 'student' model to replicate the predictions of a larger 'teacher' model. The student learns not just the correct answers but the teacher's confidence patterns. DistilBERT, for example, is 60% smaller and 60% faster than BERT while retaining 97% of its accuracy.",
        },
      ],
    },
  },
  {
    slug: "ai-safety-ethics",
    title: "AI Safety & Ethics",
    order: 4,
    sections: [
      {
        type: "explanation",
        title: "Building Responsible AI Systems",
        content: "AI systems make decisions that affect people's lives — who gets a loan, who gets hired, what news you see, whether a self-driving car stops. Building AI responsibly means ensuring these systems are fair, transparent, and safe.\n\n**Key concepts:**\n\n1. **Bias** — AI models learn from historical data, which often contains human biases. A hiring model trained on past decisions might learn to discriminate against certain groups because past hiring was biased.\n\n2. **Fairness** — Different definitions exist:\n   - **Demographic Parity** — All groups should receive positive predictions at the same rate\n   - **Equal Opportunity** — All groups should have the same true positive rate\n   - **Individual Fairness** — Similar individuals should receive similar predictions\n\n3. **Transparency & Explainability** — Can you explain WHY the model made a decision? For a loan denial, regulations may require an explanation. Black-box models make this difficult.\n\n4. **Privacy** — Models can memorize and leak training data. A language model might reveal private information it saw during training.\n\n5. **Safety** — AI systems should fail gracefully and not cause harm. A self-driving car must handle edge cases safely. An AI content filter must not miss dangerous content.\n\n6. **Accountability** — When an AI system causes harm, who is responsible? The developer? The company? The user?\n\nResponsible AI is not just ethical — it is practical. Biased systems get sued, unfair systems lose users, and unsafe systems get regulated. Building responsibly from the start is cheaper than fixing problems after deployment.",
      },
      {
        type: "daily-example",
        title: "Fair Grading in School",
        content: "AI fairness is like ensuring fair grading in a school:\n\n**The Problem (Biased AI):**\n- Imagine a teacher who unconsciously gives higher grades to students who sit in the front row\n- The grades are \"accurate\" from the teacher's perspective but biased by seating position\n- If you train an AI on these grades, it learns the bias: \"front row = better student\"\n\n**Detecting the Bias:**\n- Compare average grades across groups (front row vs back row)\n- If there is a significant gap that cannot be explained by actual performance, bias exists\n- In AI, we compare model outcomes across demographic groups the same way\n\n**Fixing the Bias:**\n- **Blind grading** — Grade papers without seeing student names (remove sensitive features from training data)\n- **Standardized rubric** — Use clear, objective criteria (define fairness metrics and enforce them)\n- **Multiple graders** — Have several teachers grade each paper (ensemble of models with bias correction)\n- **Audit regularly** — Check grade distributions each semester (monitor model fairness in production)\n\n**The Trade-offs:**\n- A perfectly \"fair\" grading system might not reward extra effort (fairness vs accuracy tension)\n- Different students might need different standards (accommodations) — this is the individual fairness challenge\n- Parents, students, and administrators might all define \"fair\" differently — there is no single definition of fairness\n\nJust like fair grading requires intentional design, fair AI requires intentional engineering. Bias does not fix itself.",
      },
      {
        type: "diagram",
        title: "Responsible AI Framework",
        content: "A comprehensive approach to building ethical AI systems",
        metadata: {
          mermaidCode: "graph TD\n    RAI[\"Responsible AI\"] --> FAIR[\"Fairness\"]\n    RAI --> TRANS[\"Transparency\"]\n    RAI --> SAFE[\"Safety\"]\n    RAI --> PRIV[\"Privacy\"]\n    FAIR --> F1[\"Bias Auditing\"]\n    FAIR --> F2[\"Fairness Metrics\"]\n    FAIR --> F3[\"Diverse Training Data\"]\n    TRANS --> T1[\"Model Explainability\"]\n    TRANS --> T2[\"Decision Logging\"]\n    TRANS --> T3[\"Documentation\"]\n    SAFE --> S1[\"Adversarial Testing\"]\n    SAFE --> S2[\"Fallback Systems\"]\n    SAFE --> S3[\"Human Oversight\"]\n    PRIV --> P1[\"Data Anonymization\"]\n    PRIV --> P2[\"Differential Privacy\"]\n    PRIV --> P3[\"Access Controls\"]\n    style RAI fill:#eff6ff,stroke:#3b82f6\n    style FAIR fill:#f0fdf4,stroke:#22c55e\n    style TRANS fill:#fefce8,stroke:#eab308\n    style SAFE fill:#fef2f2,stroke:#ef4444\n    style PRIV fill:#f5f3ff,stroke:#8b5cf6",
          caption: "Responsible AI has four pillars: fairness, transparency, safety, and privacy. Each requires specific practices and tools throughout the ML lifecycle.",
        },
      },
      {
        type: "code-example",
        title: "Detecting Bias in ML Models",
        content: "Here is a practical example of how to audit an ML model for demographic bias:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom collections import defaultdict\n\nclass BiasAuditor:\n    \"\"\"Audit an ML model for demographic bias\"\"\"\n\n    def __init__(self, model, sensitive_attribute):\n        self.model = model\n        self.sensitive_attr = sensitive_attribute\n\n    def demographic_parity(self, X, groups):\n        \"\"\"\n        Check if all groups receive positive predictions at equal rates.\n        A fair model should approve loans at similar rates across groups.\n        \"\"\"\n        predictions = self.model.predict(X)\n        group_rates = {}\n\n        for group in set(groups):\n            mask = [g == group for g in groups]\n            group_preds = [p for p, m in zip(predictions, mask) if m]\n            positive_rate = sum(group_preds) / len(group_preds)\n            group_rates[group] = round(positive_rate, 4)\n\n        # Calculate disparity\n        max_rate = max(group_rates.values())\n        min_rate = min(group_rates.values())\n        disparity_ratio = round(min_rate / max_rate, 4) if max_rate > 0 else 0\n\n        return {\n            \"group_positive_rates\": group_rates,\n            \"disparity_ratio\": disparity_ratio,\n            \"passes_80_percent_rule\": disparity_ratio >= 0.8\n        }\n\n    def equal_opportunity(self, X, y_true, groups):\n        \"\"\"\n        Check if all groups have equal true positive rates.\n        If you actually qualify for a loan, your chance of approval\n        should be the same regardless of group.\n        \"\"\"\n        predictions = self.model.predict(X)\n        group_tpr = {}\n\n        for group in set(groups):\n            # Get indices for this group where the true label is positive\n            tp = sum(1 for p, t, g in zip(predictions, y_true, groups)\n                     if g == group and t == 1 and p == 1)\n            fn = sum(1 for p, t, g in zip(predictions, y_true, groups)\n                     if g == group and t == 1 and p == 0)\n            tpr = tp / (tp + fn) if (tp + fn) > 0 else 0\n            group_tpr[group] = round(tpr, 4)\n\n        return {\n            \"group_true_positive_rates\": group_tpr,\n            \"max_tpr_gap\": round(max(group_tpr.values()) - min(group_tpr.values()), 4)\n        }\n\n\n# === DEMO: Audit a loan approval model ===\nclass MockLoanModel:\n    \"\"\"Simulated biased loan model\"\"\"\n    def predict(self, X):\n        # This model has a hidden bias: it approves group A more often\n        return [1 if x[0] > 0.4 else 0 for x in X]\n\nnp.random.seed(42)\nn_applicants = 1000\n\n# Generate test data\nfeatures = np.random.rand(n_applicants, 3)  # credit score, income, etc.\ngroups = [\"Group_A\" if i < 500 else \"Group_B\" for i in range(n_applicants)]\n\n# Make Group B features systematically lower (simulating historical bias in data)\nfor i in range(500, 1000):\n    features[i][0] *= 0.8  # Lower first feature for Group B\n\ntrue_labels = [1 if f[0] > 0.5 else 0 for f in features]\n\n# Audit the model\nmodel = MockLoanModel()\nauditor = BiasAuditor(model, \"demographic_group\")\n\nprint(\"=== DEMOGRAPHIC PARITY AUDIT ===\")\ndp = auditor.demographic_parity(features, groups)\nfor group, rate in dp[\"group_positive_rates\"].items():\n    print(\"  \" + group + \" approval rate: \" + str(round(rate * 100, 1)) + \"%\")\nprint(\"  Disparity ratio: \" + str(dp[\"disparity_ratio\"]))\nprint(\"  Passes 80% rule: \" + str(dp[\"passes_80_percent_rule\"]))\n\nprint(\"\\n=== EQUAL OPPORTUNITY AUDIT ===\")\neo = auditor.equal_opportunity(features, true_labels, groups)\nfor group, tpr in eo[\"group_true_positive_rates\"].items():\n    print(\"  \" + group + \" true positive rate: \" + str(round(tpr * 100, 1)) + \"%\")\nprint(\"  Max TPR gap: \" + str(round(eo[\"max_tpr_gap\"] * 100, 1)) + \" percentage points\")\n\nif not dp[\"passes_80_percent_rule\"]:\n    print(\"\\nWARNING: Model shows significant demographic disparity!\")\n    print(\"Action needed: Review training data for bias, consider fairness constraints.\")",
          filename: "bias_auditor.py",
        },
      },
      {
        type: "exercise",
        title: "Audit a Model for Fairness",
        content: "Practice detecting and mitigating bias in ML models",
        metadata: {
          prompt: "You are auditing a resume screening model used for hiring. The model scores resumes from 0-100. (1) Generate synthetic data with scores for two groups (Group A and Group B) where Group B has systematically lower scores. (2) Compute demographic parity and identify the bias. (3) Propose and implement at least two mitigation strategies. (4) Re-audit after mitigation to verify improvement.",
          hints: [
            "Generate scores using numpy: Group A from normal(70, 15), Group B from normal(55, 15)",
            "A simple threshold of 60 for 'interview' will show clear disparity between groups",
            "Mitigation strategy 1: Adjust threshold per group to achieve equal selection rates",
            "Mitigation strategy 2: Re-calibrate scores by normalizing within each group",
          ],
          sampleSolution: "import numpy as np\n\nnp.random.seed(42)\nn = 500\n\n# Generate biased resume scores\nscores_a = np.clip(np.random.normal(70, 15, n), 0, 100)\nscores_b = np.clip(np.random.normal(55, 15, n), 0, 100)\nall_scores = np.concatenate([scores_a, scores_b])\ngroups = [\"A\"] * n + [\"B\"] * n\n\n# Original model: threshold at 60\nthreshold = 60\npreds_a = (scores_a >= threshold).astype(int)\npreds_b = (scores_b >= threshold).astype(int)\n\nprint(\"=== BEFORE MITIGATION ===\")\nprint(\"Group A interview rate: \" + str(round(preds_a.mean() * 100, 1)) + \"%\")\nprint(\"Group B interview rate: \" + str(round(preds_b.mean() * 100, 1)) + \"%\")\nratio = preds_b.mean() / preds_a.mean()\nprint(\"Disparity ratio: \" + str(round(ratio, 3)))\nprint(\"Passes 80% rule: \" + str(ratio >= 0.8))\n\n# MITIGATION 1: Group-specific thresholds\nprint(\"\\n=== MITIGATION 1: Adjusted Thresholds ===\")\ntarget_rate = 0.55\nthresh_a = np.percentile(scores_a, (1 - target_rate) * 100)\nthresh_b = np.percentile(scores_b, (1 - target_rate) * 100)\npreds_a_fixed = (scores_a >= thresh_a).astype(int)\npreds_b_fixed = (scores_b >= thresh_b).astype(int)\nprint(\"Group A rate: \" + str(round(preds_a_fixed.mean() * 100, 1)) + \"%\")\nprint(\"Group B rate: \" + str(round(preds_b_fixed.mean() * 100, 1)) + \"%\")\n\n# MITIGATION 2: Score calibration\nprint(\"\\n=== MITIGATION 2: Calibrated Scores ===\")\ncal_a = (scores_a - scores_a.mean()) / scores_a.std() * 15 + 65\ncal_b = (scores_b - scores_b.mean()) / scores_b.std() * 15 + 65\nnew_preds_a = (cal_a >= 60).astype(int)\nnew_preds_b = (cal_b >= 60).astype(int)\nprint(\"Group A rate: \" + str(round(new_preds_a.mean() * 100, 1)) + \"%\")\nprint(\"Group B rate: \" + str(round(new_preds_b.mean() * 100, 1)) + \"%\")\nnew_ratio = new_preds_b.mean() / new_preds_a.mean()\nprint(\"New disparity ratio: \" + str(round(new_ratio, 3)))\nprint(\"Passes 80% rule: \" + str(new_ratio >= 0.8))",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Hiring Algorithm Controversies",
        content: "AI bias in hiring has led to real-world controversies that highlight why fairness matters:\n\n- **Amazon's Resume Screener (2018)** — Amazon built an AI to screen resumes and discovered it penalized resumes containing the word \"women's\" (as in \"women's chess club captain\"). The model had learned from 10 years of hiring data that was predominantly male. Amazon scrapped the tool entirely.\n\n- **HireVue Video Interviews** — HireVue used AI to analyze facial expressions and tone of voice in video interviews. Critics argued this could discriminate against people with disabilities, non-native speakers, and different cultural communication styles. Under pressure, HireVue removed facial analysis from their product in 2021.\n\n- **Illinois AI Video Interview Act** — Illinois became the first US state to regulate AI in hiring, requiring companies to notify candidates that AI is being used, explain how it works, and obtain consent. Similar laws followed in New York City and the EU.\n\n- **Audit Requirements** — New York City's Local Law 144 requires annual bias audits of AI hiring tools. Companies must publish audit results showing impact ratios across race and gender categories.\n\n**Key lessons for AI engineers:**\n1. Historical data contains historical biases — training on biased data produces biased models\n2. Fairness must be designed in from the start, not bolted on at the end\n3. Regular auditing is essential — bias can emerge over time as the world changes\n4. Transparency builds trust — explain how AI decisions are made\n5. Regulations are coming — building fair systems now is cheaper than retrofitting later",
      },
    ],
    quiz: {
      questions: [
        {
          id: "prod-ethics-q1",
          question: "Why do AI models often learn human biases?",
          options: [
            { id: "a", text: "AI models are programmed to be biased by developers" },
            { id: "b", text: "Models learn patterns from historical data, which often reflects existing societal biases" },
            { id: "c", text: "AI models have their own preferences and opinions" },
            { id: "d", text: "Bias only exists in small models, not large ones" },
          ],
          correctOptionId: "b",
          explanation: "AI models learn patterns from data. If historical hiring data shows a gender imbalance, the model learns to replicate that imbalance. The model is not intentionally biased — it is faithfully reproducing the patterns in the data it was trained on. This is why data auditing and fairness constraints are essential.",
        },
        {
          id: "prod-ethics-q2",
          question: "What is the '80% rule' in fairness auditing?",
          options: [
            { id: "a", text: "The model must be 80% accurate" },
            { id: "b", text: "The selection rate for any group should be at least 80% of the highest group's selection rate" },
            { id: "c", text: "80% of users must approve of the model" },
            { id: "d", text: "80% of the training data must be labeled" },
          ],
          correctOptionId: "b",
          explanation: "The 80% rule (also called the four-fifths rule) states that the selection rate for any protected group should be at least 80% of the rate for the group with the highest selection rate. For example, if Group A has a 60% approval rate, Group B should have at least 48% (60% x 0.8). Below this threshold, the disparity may indicate illegal discrimination.",
        },
        {
          id: "prod-ethics-q3",
          question: "What is the difference between demographic parity and equal opportunity as fairness metrics?",
          options: [
            { id: "a", text: "They are the same thing" },
            { id: "b", text: "Demographic parity requires equal positive prediction rates; equal opportunity requires equal true positive rates among qualified individuals" },
            { id: "c", text: "Demographic parity is for classification; equal opportunity is for regression" },
            { id: "d", text: "Equal opportunity is always stricter than demographic parity" },
          ],
          correctOptionId: "b",
          explanation: "Demographic parity asks: 'Are all groups approved at the same rate?' Equal opportunity asks: 'Among people who actually qualify, are all groups approved at the same rate?' Equal opportunity is often preferred because it allows for different base rates while ensuring that qualified individuals from all groups have equal chances.",
        },
      ],
    },
  },
];
