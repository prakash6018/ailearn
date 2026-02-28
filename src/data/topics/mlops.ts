import type { Topic } from "@/types/module";

export const mlopsTopics: Topic[] = [
  {
    slug: "model-serving",
    title: "Model Serving & APIs",
    order: 1,
    relatedDemoSlug: "deployment-simulator",
    sections: [
      {
        type: "explanation",
        title: "What Is Model Serving?",
        content: "Model serving is the process of deploying a trained machine learning model as a web service so that other applications can send it data and receive predictions in return.\n\nThink about it this way: training a model is like teaching a chef to cook a dish. Model serving is opening a restaurant where customers can order that dish. Without serving, your model just sits on your laptop — useful to no one.\n\n**How it works:**\n\n1. **Train your model** — Teach it to make predictions (offline, on your machine)\n2. **Wrap it in an API** — Create a web endpoint (URL) that accepts input data and returns predictions\n3. **Deploy it** — Host the API on a server so anyone can call it\n4. **Scale it** — Handle thousands or millions of requests per second\n\n**Key concepts:**\n\n- **REST API** — The most common way to serve models. Clients send HTTP requests with input data and receive JSON responses with predictions\n- **Latency** — How fast the model responds. For real-time applications, you need responses in milliseconds\n- **Throughput** — How many requests the model can handle per second\n- **Batch vs Real-time** — Some models process requests one at a time (real-time), others process many at once (batch) for efficiency\n\nPopular frameworks for model serving include **FastAPI**, **Flask**, **TensorFlow Serving**, and **TorchServe**.",
      },
      {
        type: "daily-example",
        title: "Ordering Food Through an App",
        content: "Model serving works exactly like ordering food through a delivery app:\n\n**You (The Client Application):**\n- You open the app and place an order (send an API request)\n- You specify what you want: \"Large pizza, extra cheese\" (input data / features)\n- You hit \"Order\" and wait for a response\n\n**The Restaurant Kitchen (The Model Server):**\n- The kitchen receives your order (API receives the request)\n- The chef prepares your food using their skills (model processes the input)\n- The dish is packaged and ready (prediction is formatted as a response)\n- The kitchen can handle many orders at once (throughput)\n\n**The Delivery (The API Response):**\n- Your food arrives at your door (prediction returned to the client)\n- You get an estimated delivery time (latency)\n- If the restaurant is busy, you wait longer (high load affects response time)\n\n**Scaling the Kitchen:**\n- If too many orders come in, the restaurant opens a second kitchen (horizontal scaling)\n- Or they hire faster chefs (vertical scaling / GPU acceleration)\n- A load balancer is like a manager who routes orders to whichever kitchen is least busy\n\nJust like you do not need to know how to cook to order food, client applications do not need to know how the ML model works — they just call the API!",
      },
      {
        type: "diagram",
        title: "Model Serving Architecture",
        content: "How a trained model becomes a production API",
        metadata: {
          mermaidCode: "graph LR\n    CLIENT[\"Client Apps\"] --> LB[\"Load Balancer\"]\n    LB --> S1[\"Model Server 1\"]\n    LB --> S2[\"Model Server 2\"]\n    LB --> S3[\"Model Server 3\"]\n    S1 --> MODEL[\"Trained Model\"]\n    S2 --> MODEL\n    S3 --> MODEL\n    MODEL --> CACHE[\"Prediction Cache\"]\n    S1 --> LOG[\"Request Logs\"]\n    S2 --> LOG\n    S3 --> LOG\n    LOG --> MON[\"Monitoring\"]\n    style CLIENT fill:#fef2f2,stroke:#ef4444\n    style LB fill:#fefce8,stroke:#eab308\n    style S1 fill:#eff6ff,stroke:#3b82f6\n    style S2 fill:#eff6ff,stroke:#3b82f6\n    style S3 fill:#eff6ff,stroke:#3b82f6\n    style MODEL fill:#f0fdf4,stroke:#22c55e\n    style MON fill:#f5f3ff,stroke:#8b5cf6",
          caption: "Client requests flow through a load balancer to multiple model servers. Logs are collected for monitoring and debugging.",
        },
      },
      {
        type: "code-example",
        title: "Serving a Model with FastAPI",
        content: "Here is a complete example of wrapping a trained model in a FastAPI web service:",
        metadata: {
          language: "python",
          code: "from fastapi import FastAPI\nfrom pydantic import BaseModel\nimport numpy as np\nimport pickle\n\n# Initialize the FastAPI app\napp = FastAPI(title=\"ML Model API\", version=\"1.0\")\n\n# Load the trained model at startup\n# In production, this would load from a model registry\nclass SimpleModel:\n    def predict(self, features):\n        # Simulating a house price prediction model\n        base_price = 100000\n        sqft_weight = 150\n        bedrooms_weight = 25000\n        return base_price + features[0] * sqft_weight + features[1] * bedrooms_weight\n\nmodel = SimpleModel()\n\n# Define the input schema\nclass HouseFeatures(BaseModel):\n    square_feet: float\n    bedrooms: int\n    bathrooms: int\n    year_built: int\n\n# Define the output schema\nclass Prediction(BaseModel):\n    predicted_price: float\n    confidence: float\n    model_version: str\n\n# Health check endpoint\n@app.get(\"/health\")\ndef health_check():\n    return {\"status\": \"healthy\", \"model_loaded\": True}\n\n# Prediction endpoint\n@app.post(\"/predict\", response_model=Prediction)\ndef predict_price(house: HouseFeatures):\n    # Prepare features for the model\n    features = [house.square_feet, house.bedrooms]\n\n    # Get prediction\n    price = model.predict(features)\n\n    return Prediction(\n        predicted_price=round(price, 2),\n        confidence=0.85,\n        model_version=\"v1.0\"\n    )\n\n# Run with: uvicorn model_api:app --host 0.0.0.0 --port 8000\n\n# Test with curl:\n# curl -X POST http://localhost:8000/predict \\\n#   -H \"Content-Type: application/json\" \\\n#   -d '{\"square_feet\": 1500, \"bedrooms\": 3, \"bathrooms\": 2, \"year_built\": 2010}'",
          filename: "model_api.py",
        },
      },
      {
        type: "exercise",
        title: "Design a Serving Endpoint",
        content: "Build a model serving API",
        metadata: {
          prompt: "Design a FastAPI endpoint for a sentiment analysis model. The API should: (1) Accept a text review as input, (2) Return a sentiment label (positive/negative/neutral) with a confidence score, (3) Include error handling for empty text, (4) Add a batch prediction endpoint that accepts multiple reviews at once.",
          hints: [
            "Use Pydantic BaseModel for input/output schemas",
            "The single prediction endpoint should be POST /predict",
            "The batch endpoint could be POST /predict/batch accepting a list of texts",
            "Simulate the model with simple keyword matching for now",
          ],
          sampleSolution: "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\nfrom typing import List\n\napp = FastAPI(title=\"Sentiment Analysis API\")\n\nclass ReviewInput(BaseModel):\n    text: str\n\nclass BatchInput(BaseModel):\n    reviews: List[str]\n\nclass SentimentResult(BaseModel):\n    text: str\n    sentiment: str\n    confidence: float\n\ndef analyze_sentiment(text: str) -> dict:\n    \"\"\"Simple keyword-based sentiment (placeholder for real model)\"\"\"\n    text_lower = text.lower()\n    positive_words = [\"great\", \"love\", \"excellent\", \"amazing\", \"good\"]\n    negative_words = [\"bad\", \"terrible\", \"awful\", \"hate\", \"poor\"]\n    pos = sum(1 for w in positive_words if w in text_lower)\n    neg = sum(1 for w in negative_words if w in text_lower)\n    if pos > neg:\n        return {\"sentiment\": \"positive\", \"confidence\": 0.7 + pos * 0.05}\n    elif neg > pos:\n        return {\"sentiment\": \"negative\", \"confidence\": 0.7 + neg * 0.05}\n    return {\"sentiment\": \"neutral\", \"confidence\": 0.5}\n\n@app.post(\"/predict\", response_model=SentimentResult)\ndef predict(review: ReviewInput):\n    if not review.text.strip():\n        raise HTTPException(status_code=400, detail=\"Text cannot be empty\")\n    result = analyze_sentiment(review.text)\n    return SentimentResult(text=review.text, **result)\n\n@app.post(\"/predict/batch\", response_model=List[SentimentResult])\ndef predict_batch(batch: BatchInput):\n    results = []\n    for text in batch.reviews:\n        result = analyze_sentiment(text)\n        results.append(SentimentResult(text=text, **result))\n    return results",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Uber's ML Platform — Michelangelo",
        content: "**Uber** built Michelangelo, one of the most advanced ML serving platforms in the industry:\n\n- **Real-time Predictions** — When you open the Uber app, Michelangelo serves predictions for ETA, surge pricing, and driver matching in under 100 milliseconds. That means the model receives your location, processes it, and returns a prediction before you even notice a delay.\n- **Thousands of Models** — Michelangelo serves thousands of different ML models simultaneously. Each feature in the app (estimated fare, route optimization, fraud detection) has its own model.\n- **Feature Store Integration** — Models pull precomputed features from Uber's feature store at serving time. This ensures the features used in production exactly match what the model was trained on.\n- **Auto-scaling** — During peak hours (Friday evening, New Year's Eve), Michelangelo automatically scales up to handle 10x the normal traffic, then scales back down to save costs.\n- **A/B Testing** — New model versions are deployed to a small percentage of users first. If the new model performs better (faster ETAs, fewer cancellations), it gradually rolls out to everyone.\n\nThe FastAPI pattern you just learned is the starting point. Platforms like Michelangelo add production-grade features like auto-scaling, canary deployments, and real-time monitoring on top of the same core concept.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "mlops-serving-q1",
          question: "What is the primary purpose of model serving?",
          options: [
            { id: "a", text: "To train models faster using distributed computing" },
            { id: "b", text: "To make a trained model available as a web service that applications can call" },
            { id: "c", text: "To store model weights in a database" },
            { id: "d", text: "To visualize model predictions in a dashboard" },
          ],
          correctOptionId: "b",
          explanation: "Model serving is about deploying a trained model as a web service (API) so other applications can send data and receive predictions. Without serving, a model is just a file on a computer and cannot be used by real users.",
        },
        {
          id: "mlops-serving-q2",
          question: "Why is latency important in model serving?",
          options: [
            { id: "a", text: "It is not important — accuracy is all that matters" },
            { id: "b", text: "Lower latency means users get predictions faster, which improves user experience" },
            { id: "c", text: "High latency makes models more accurate" },
            { id: "d", text: "Latency only matters for batch processing" },
          ],
          correctOptionId: "b",
          explanation: "In real-time applications like ride-sharing or search, users expect instant results. If a model takes 5 seconds to respond instead of 50 milliseconds, users will leave. Low latency is critical for production ML systems.",
        },
        {
          id: "mlops-serving-q3",
          question: "What does a load balancer do in a model serving architecture?",
          options: [
            { id: "a", text: "It trains the model on multiple GPUs" },
            { id: "b", text: "It distributes incoming requests evenly across multiple model servers" },
            { id: "c", text: "It compresses the model to reduce memory usage" },
            { id: "d", text: "It stores prediction results in a database" },
          ],
          correctOptionId: "b",
          explanation: "A load balancer distributes incoming API requests across multiple server instances. This prevents any single server from being overwhelmed and ensures consistent response times even under heavy traffic.",
        },
      ],
    },
  },
  {
    slug: "ci-cd-for-ml",
    title: "CI/CD for Machine Learning",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "What Is CI/CD for ML?",
        content: "**CI/CD** stands for Continuous Integration / Continuous Deployment. It is the practice of automatically testing and deploying code changes. For machine learning, CI/CD has extra challenges because you are not just shipping code — you are shipping code AND data AND models.\n\n**Traditional CI/CD (Software):**\n- Developer pushes code\n- Automated tests run\n- If tests pass, code is deployed to production\n\n**ML CI/CD adds:**\n- **Data validation** — Has the training data changed? Are there quality issues?\n- **Model training** — Retrain the model with new data or code changes\n- **Model validation** — Is the new model actually better than the current one?\n- **Model deployment** — Swap the old model with the new one safely\n\n**Key concepts:**\n\n- **Continuous Training (CT)** — Automatically retrain models when new data arrives\n- **Model Registry** — A versioned store for trained models (like Git for models)\n- **Canary Deployment** — Roll out a new model to 5% of users first, monitor it, then gradually increase\n- **Rollback** — If the new model performs worse, instantly switch back to the old one\n\nWithout CI/CD, deploying a new model is a manual, error-prone process that can take days. With CI/CD, it is automated and takes minutes.",
      },
      {
        type: "daily-example",
        title: "Assembly Line Quality Checks",
        content: "CI/CD for ML works like quality checks on a manufacturing assembly line:\n\n**The Assembly Line (Your ML Pipeline):**\n- Raw materials arrive (new training data)\n- Workers assemble the product (model training)\n- Quality inspectors check every unit (automated tests)\n- Approved products go to the store (deployment)\n\n**Quality Gates (CI/CD Checks):**\n\n1. **Incoming Materials Check (Data Validation):**\n   - \"Are these materials within spec?\" = \"Is the data schema correct? Any nulls?\"\n   - If materials are bad, stop the line immediately\n\n2. **Assembly Check (Training Validation):**\n   - \"Did the machine assemble it correctly?\" = \"Did training complete without errors?\"\n   - Check that the model converged and metrics look reasonable\n\n3. **Quality Inspection (Model Validation):**\n   - \"Does this product meet our quality bar?\" = \"Is accuracy above 95%? Is latency under 100ms?\"\n   - Compare new model against the current production model\n\n4. **Shipping (Deployment):**\n   - \"Ship to one store first, then all stores\" = \"Canary deploy to 5%, then 100%\"\n   - If customers complain, recall the product (rollback)\n\nEvery car, phone, and appliance goes through this process. Your ML models should too!",
      },
      {
        type: "diagram",
        title: "ML CI/CD Pipeline",
        content: "The stages of an automated ML deployment pipeline",
        metadata: {
          mermaidCode: "graph TD\n    A[\"Code Change or New Data\"] --> B[\"Data Validation\"]\n    B --> C{\"Data Quality OK?\"}\n    C -->|No| FAIL1[\"Alert & Stop\"]\n    C -->|Yes| D[\"Model Training\"]\n    D --> E[\"Model Evaluation\"]\n    E --> F{\"Better than Current?\"}\n    F -->|No| FAIL2[\"Log Results & Stop\"]\n    F -->|Yes| G[\"Register Model\"]\n    G --> H[\"Canary Deploy 5%\"]\n    H --> I{\"Metrics Healthy?\"}\n    I -->|No| J[\"Rollback\"]\n    I -->|Yes| K[\"Full Deploy 100%\"]\n    K --> L[\"Monitor\"]\n    style A fill:#fefce8,stroke:#eab308\n    style D fill:#eff6ff,stroke:#3b82f6\n    style G fill:#f0fdf4,stroke:#22c55e\n    style K fill:#f0fdf4,stroke:#22c55e\n    style FAIL1 fill:#fef2f2,stroke:#ef4444\n    style FAIL2 fill:#fef2f2,stroke:#ef4444\n    style J fill:#fef2f2,stroke:#ef4444",
          caption: "Every stage has a quality gate. If any check fails, the pipeline stops to prevent deploying a bad model.",
        },
      },
      {
        type: "code-example",
        title: "GitHub Actions for ML CI/CD",
        content: "Here is a practical example of a GitHub Actions workflow that automates ML model testing and deployment:",
        metadata: {
          language: "python",
          code: "# .github/workflows/ml-pipeline.yml (shown as Python for readability)\n# This represents the YAML workflow config as executable logic\n\nimport subprocess\nimport json\nimport sys\n\n# === STEP 1: DATA VALIDATION ===\ndef validate_data(data_path):\n    \"\"\"Check data quality before training\"\"\"\n    import pandas as pd\n\n    df = pd.read_csv(data_path)\n\n    checks = {\n        \"has_rows\": len(df) > 100,\n        \"no_nulls_in_target\": df[\"target\"].isnull().sum() == 0,\n        \"features_in_range\": df[\"feature1\"].between(0, 1).all(),\n        \"schema_valid\": set([\"feature1\", \"feature2\", \"target\"]).issubset(df.columns)\n    }\n\n    for check_name, passed in checks.items():\n        status = \"PASS\" if passed else \"FAIL\"\n        print(\"[\" + status + \"] \" + check_name)\n\n    if not all(checks.values()):\n        print(\"Data validation FAILED. Stopping pipeline.\")\n        sys.exit(1)\n    print(\"All data checks passed!\")\n\n\n# === STEP 2: TRAIN & EVALUATE ===\ndef train_and_evaluate():\n    \"\"\"Train model and compare against current production model\"\"\"\n    from sklearn.model_selection import train_test_split\n    from sklearn.ensemble import RandomForestClassifier\n    from sklearn.metrics import accuracy_score\n\n    # Train new model (simplified)\n    # X_train, X_test, y_train, y_test = train_test_split(...)\n    # model = RandomForestClassifier().fit(X_train, y_train)\n\n    new_accuracy = 0.95  # simulated\n    current_accuracy = 0.93  # loaded from model registry\n\n    print(\"New model accuracy:\", new_accuracy)\n    print(\"Current model accuracy:\", current_accuracy)\n\n    if new_accuracy <= current_accuracy:\n        print(\"New model is NOT better. Skipping deployment.\")\n        sys.exit(0)\n\n    print(\"New model is better! Proceeding to deployment.\")\n    return new_accuracy\n\n\n# === STEP 3: REGISTER & DEPLOY ===\ndef deploy_model(model_version, accuracy):\n    \"\"\"Register model and deploy with canary strategy\"\"\"\n    # Save model metadata\n    metadata = {\n        \"version\": model_version,\n        \"accuracy\": accuracy,\n        \"status\": \"canary\",\n        \"traffic_percent\": 5\n    }\n    print(\"Registered model:\", json.dumps(metadata, indent=2))\n    print(\"Canary deployment started at 5% traffic\")\n    print(\"Monitor for 1 hour, then promote to 100% if healthy\")\n\n\n# Run the pipeline\nprint(\"=== ML CI/CD Pipeline ===\")\n# validate_data(\"data/training_data.csv\")\naccuracy = train_and_evaluate()\ndeploy_model(\"v2.1\", accuracy)",
          filename: "ml_cicd_pipeline.py",
        },
      },
      {
        type: "exercise",
        title: "Design an ML Testing Strategy",
        content: "Create a comprehensive test plan for an ML model",
        metadata: {
          prompt: "Design a testing strategy for an email spam classifier that is being updated weekly with new training data. Define: (1) Data validation tests (what could go wrong with the data?), (2) Model quality tests (what metrics should you check?), (3) Integration tests (does the model work with the rest of the system?), (4) Define rollback criteria — when should you revert to the old model?",
          hints: [
            "Data tests: check for class imbalance changes, missing fields, unexpected characters, data volume anomalies",
            "Model tests: accuracy, precision, recall, F1 score, false positive rate (marking good emails as spam is worse than missing spam)",
            "Integration tests: API response time, correct input/output format, handling of edge cases (empty email, very long email)",
            "Rollback criteria: accuracy drops below 95%, false positive rate above 0.1%, latency above 200ms",
          ],
          sampleSolution: "# ML Testing Strategy for Spam Classifier\n\ndef data_validation_tests(new_data, historical_stats):\n    \"\"\"Tests to run on new training data before training\"\"\"\n    tests = {}\n\n    # Check data volume is within expected range\n    tests[\"volume_check\"] = len(new_data) > 1000\n\n    # Check class distribution has not shifted dramatically\n    spam_ratio = new_data[\"label\"].mean()\n    tests[\"class_balance\"] = 0.2 < spam_ratio < 0.5\n\n    # Check for missing values in critical fields\n    tests[\"no_null_emails\"] = new_data[\"email_text\"].notnull().all()\n    tests[\"no_null_labels\"] = new_data[\"label\"].notnull().all()\n\n    return tests\n\ndef model_quality_tests(model, test_data):\n    \"\"\"Tests to validate model quality\"\"\"\n    tests = {}\n    predictions = model.predict(test_data[\"features\"])\n\n    tests[\"accuracy_above_95\"] = accuracy_score(test_data[\"label\"], predictions) > 0.95\n    tests[\"false_positive_below_0.1%\"] = false_positive_rate(predictions) < 0.001\n    tests[\"recall_above_90\"] = recall_score(test_data[\"label\"], predictions) > 0.90\n\n    return tests\n\ndef integration_tests(api_url):\n    \"\"\"Tests to verify the model works in the system\"\"\"\n    import requests\n    tests = {}\n\n    response = requests.post(api_url, json={\"email\": \"Buy now! Free prize!\"})\n    tests[\"responds_200\"] = response.status_code == 200\n    tests[\"latency_under_200ms\"] = response.elapsed.total_seconds() < 0.2\n    tests[\"returns_valid_label\"] = response.json()[\"label\"] in [\"spam\", \"ham\"]\n\n    return tests\n\nROLLBACK_CRITERIA = {\n    \"accuracy_below\": 0.95,\n    \"false_positive_rate_above\": 0.001,\n    \"latency_p99_above_ms\": 200,\n    \"error_rate_above\": 0.01\n}",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Google's ML Infrastructure — TFX",
        content: "**Google** built TensorFlow Extended (TFX), one of the most mature ML CI/CD platforms in the world:\n\n- **Continuous Training** — Google's models retrain automatically when new data arrives. For Google Search, this means the ranking model is constantly updated with the latest search patterns and user behavior.\n- **Data Validation with TFDV** — Before any model trains, TensorFlow Data Validation automatically checks for anomalies. If the distribution of search queries suddenly shifts (say, during a major news event), the system flags it for human review.\n- **Model Analysis with TFMA** — After training, TensorFlow Model Analysis evaluates the model across different slices of data. Does the model perform equally well for English and Spanish queries? For mobile and desktop users? If any slice degrades, deployment is blocked.\n- **Canary Deployment** — Google rolls out new models to a small percentage of traffic first. For a service handling billions of requests per day, even a 1% canary means millions of real user interactions to validate.\n- **Automated Rollback** — If metrics drop below thresholds during canary, the system automatically rolls back to the previous model version without any human intervention.\n\nGoogle's philosophy: manual ML deployment does not scale. At their size, there is no choice but to automate everything from data validation to model deployment to monitoring.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "mlops-cicd-q1",
          question: "How does ML CI/CD differ from traditional software CI/CD?",
          options: [
            { id: "a", text: "There is no difference — the same process works for both" },
            { id: "b", text: "ML CI/CD must also validate data quality, model performance, and handle model versioning" },
            { id: "c", text: "ML CI/CD does not need automated tests" },
            { id: "d", text: "ML CI/CD only handles code, not models" },
          ],
          correctOptionId: "b",
          explanation: "ML CI/CD extends traditional CI/CD with data validation (is the data good?), model evaluation (is the new model better?), and model registry (versioned model storage). You are shipping code, data, and models together.",
        },
        {
          id: "mlops-cicd-q2",
          question: "What is a canary deployment in the context of ML?",
          options: [
            { id: "a", text: "Deploying a model only for bird-related predictions" },
            { id: "b", text: "Rolling out a new model to a small percentage of traffic first to validate it before full deployment" },
            { id: "c", text: "Deploying a model to a single server for testing" },
            { id: "d", text: "Running the model on synthetic data before real data" },
          ],
          correctOptionId: "b",
          explanation: "Canary deployment sends a small percentage (e.g., 5%) of real traffic to the new model while the rest still uses the old model. If the new model performs well on real users, it gradually gets more traffic. If it performs poorly, it is rolled back. The name comes from canaries used in coal mines to detect danger early.",
        },
        {
          id: "mlops-cicd-q3",
          question: "When should a new model deployment be automatically rolled back?",
          options: [
            { id: "a", text: "When the new model has a different architecture than the old one" },
            { id: "b", text: "When key metrics like accuracy, latency, or error rate cross defined thresholds" },
            { id: "c", text: "Rollbacks should never be automatic" },
            { id: "d", text: "Only when the server crashes" },
          ],
          correctOptionId: "b",
          explanation: "Automatic rollback should trigger when critical metrics degrade beyond predefined thresholds — for example, if accuracy drops below 95%, latency exceeds 200ms, or error rate climbs above 1%. Waiting for a human to notice problems is too slow for production systems.",
        },
      ],
    },
  },
  {
    slug: "monitoring",
    title: "Model Monitoring & Drift Detection",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "Why Model Monitoring Matters",
        content: "A model that works great today might fail silently tomorrow. Unlike traditional software that either works or crashes, ML models can **degrade gradually** without any error messages. This is why monitoring is essential.\n\n**What can go wrong after deployment:**\n\n- **Data Drift** — The real-world data changes over time. A model trained on pre-pandemic shopping data will make bad predictions post-pandemic because buying patterns changed.\n- **Concept Drift** — The relationship between input and output changes. What counts as \"spam\" evolves as spammers use new tactics.\n- **Feature Drift** — Individual features shift in distribution. If average user age changes from 25 to 40, a model trained on younger users will struggle.\n- **Model Staleness** — The world moves on but the model stays frozen. Yesterday's news is not today's news.\n\n**What to monitor:**\n\n1. **Prediction Distribution** — Are predictions shifting? If a fraud model suddenly flags 50% of transactions instead of 2%, something is wrong.\n2. **Input Distribution** — Are the inputs changing? Compare current input features against training data distributions.\n3. **Performance Metrics** — Accuracy, precision, recall measured against ground truth (when available).\n4. **Latency & Errors** — Is the model responding quickly? Are there API errors?\n5. **Business Metrics** — Are downstream KPIs (click-through rate, revenue) still healthy?\n\nThe goal is to detect problems BEFORE users are affected, not after.",
      },
      {
        type: "daily-example",
        title: "Car Dashboard Warning Lights",
        content: "Model monitoring is exactly like the warning lights on your car dashboard:\n\n**Engine Temperature Gauge (Model Accuracy):**\n- Normal range: your model performs within expected accuracy bounds\n- Warning zone: accuracy is dropping slowly — investigate soon\n- Red zone: accuracy has crashed — stop and fix immediately\n\n**Check Engine Light (Data Drift Alert):**\n- The light comes on when something is off under the hood\n- You might not notice any problem yet, but the sensors detected an anomaly\n- Ignoring it leads to bigger problems later\n- Similarly, data drift alerts fire when input distributions shift, even if predictions still seem OK\n\n**Fuel Gauge (Model Staleness):**\n- A full tank means a freshly trained model\n- As time passes, the tank empties (the model gets stale)\n- Eventually you need to refuel (retrain the model)\n\n**Speedometer (Latency):**\n- Shows real-time performance\n- If the model is too slow (too high speed on a bad road), you need to adjust\n\n**Oil Pressure (Data Quality):**\n- If oil pressure drops (data quality degrades), the engine will seize\n- Monitor data completeness, null rates, and schema changes\n\nJust like you would not drive cross-country without working dashboard gauges, you should not run an ML model in production without monitoring!",
      },
      {
        type: "diagram",
        title: "Model Monitoring Pipeline",
        content: "How monitoring detects and responds to model issues",
        metadata: {
          mermaidCode: "graph TD\n    PROD[\"Production Model\"] --> PRED[\"Predictions\"]\n    PROD --> LOGS[\"Request Logs\"]\n    LOGS --> DD[\"Drift Detector\"]\n    LOGS --> PM[\"Performance Monitor\"]\n    LOGS --> LM[\"Latency Monitor\"]\n    DD --> ALERT{\"Drift Detected?\"}\n    PM --> ALERT2{\"Perf Degraded?\"}\n    LM --> ALERT3{\"Latency High?\"}\n    ALERT -->|Yes| NOTIFY[\"Alert Team\"]\n    ALERT2 -->|Yes| NOTIFY\n    ALERT3 -->|Yes| NOTIFY\n    NOTIFY --> RETRAIN[\"Trigger Retraining\"]\n    NOTIFY --> ROLLBACK[\"Rollback Model\"]\n    NOTIFY --> DASH[\"Update Dashboard\"]\n    style PROD fill:#eff6ff,stroke:#3b82f6\n    style DD fill:#fefce8,stroke:#eab308\n    style PM fill:#fefce8,stroke:#eab308\n    style LM fill:#fefce8,stroke:#eab308\n    style NOTIFY fill:#fef2f2,stroke:#ef4444\n    style RETRAIN fill:#f0fdf4,stroke:#22c55e\n    style ROLLBACK fill:#fef2f2,stroke:#ef4444",
          caption: "Monitoring systems continuously analyze predictions, data distributions, and performance. Alerts trigger automated responses like retraining or rollback.",
        },
      },
      {
        type: "code-example",
        title: "Building a Drift Detector",
        content: "Here is a practical drift detection system that compares current data distributions against training data:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom scipy import stats\n\nclass DriftDetector:\n    \"\"\"Detect when production data drifts from training data\"\"\"\n\n    def __init__(self, reference_data, feature_names, threshold=0.05):\n        self.reference = reference_data\n        self.feature_names = feature_names\n        self.threshold = threshold  # p-value threshold\n        self.alerts = []\n\n    def check_drift(self, current_data):\n        \"\"\"Compare current data against reference using KS test\"\"\"\n        results = {}\n\n        for i, feature in enumerate(self.feature_names):\n            ref_values = self.reference[:, i]\n            cur_values = current_data[:, i]\n\n            # Kolmogorov-Smirnov test: are these from the same distribution?\n            ks_stat, p_value = stats.ks_2samp(ref_values, cur_values)\n\n            drift_detected = p_value < self.threshold\n            results[feature] = {\n                \"ks_statistic\": round(ks_stat, 4),\n                \"p_value\": round(p_value, 4),\n                \"drift_detected\": drift_detected\n            }\n\n            if drift_detected:\n                self.alerts.append(\n                    \"DRIFT ALERT: \" + feature + \" has shifted \"\n                    \"(KS=\" + str(round(ks_stat, 3)) + \", p=\" + str(round(p_value, 4)) + \")\"\n                )\n\n        return results\n\n    def check_prediction_drift(self, training_preds, current_preds):\n        \"\"\"Check if model predictions are shifting\"\"\"\n        ks_stat, p_value = stats.ks_2samp(training_preds, current_preds)\n        return {\n            \"prediction_drift\": p_value < self.threshold,\n            \"ks_statistic\": round(ks_stat, 4),\n            \"training_mean\": round(np.mean(training_preds), 4),\n            \"current_mean\": round(np.mean(current_preds), 4)\n        }\n\n\n# === DEMO ===\nnp.random.seed(42)\n\n# Training data (what the model learned from)\ntraining_data = np.random.normal(loc=[50, 100], scale=[10, 20], size=(1000, 2))\nfeatures = [\"user_age\", \"purchase_amount\"]\n\ndetector = DriftDetector(training_data, features)\n\n# Week 1: No drift (data looks similar to training)\nweek1_data = np.random.normal(loc=[50, 100], scale=[10, 20], size=(500, 2))\nprint(\"Week 1 Results:\")\nresults = detector.check_drift(week1_data)\nfor feat, r in results.items():\n    status = \"DRIFT\" if r[\"drift_detected\"] else \"OK\"\n    print(\"  \" + feat + \": \" + status + \" (p=\" + str(r[\"p_value\"]) + \")\")\n\n# Week 5: Drift detected (user demographics shifted)\nweek5_data = np.random.normal(loc=[35, 150], scale=[10, 25], size=(500, 2))\nprint(\"\\nWeek 5 Results:\")\nresults = detector.check_drift(week5_data)\nfor feat, r in results.items():\n    status = \"DRIFT\" if r[\"drift_detected\"] else \"OK\"\n    print(\"  \" + feat + \": \" + status + \" (p=\" + str(r[\"p_value\"]) + \")\")\n\nprint(\"\\nAlerts:\")\nfor alert in detector.alerts:\n    print(\"  \" + alert)",
          filename: "drift_detector.py",
        },
      },
      {
        type: "exercise",
        title: "Set Up Monitoring Alerts",
        content: "Design a monitoring system for a production model",
        metadata: {
          prompt: "Design a monitoring system for a credit card fraud detection model. Define: (1) What metrics would you monitor (data, model, and business metrics)? (2) What thresholds would trigger alerts? (3) Write Python code for a simple monitor that checks prediction distribution and flags anomalies. (4) What automated actions should each alert trigger?",
          hints: [
            "Data metrics: transaction amount distribution, merchant category distribution, null rates",
            "Model metrics: false positive rate, detection rate, prediction latency",
            "Business metrics: fraudulent transactions caught, legitimate transactions blocked, customer complaints",
            "Use statistical tests (KS test, z-score) to detect distribution shifts",
          ],
          sampleSolution: "import numpy as np\nfrom collections import deque\n\nclass FraudModelMonitor:\n    def __init__(self):\n        self.baseline_fraud_rate = 0.02  # 2% fraud rate in training\n        self.recent_predictions = deque(maxlen=10000)\n        self.alert_log = []\n\n    def log_prediction(self, prediction_score, is_fraud_pred):\n        self.recent_predictions.append({\n            \"score\": prediction_score,\n            \"is_fraud\": is_fraud_pred\n        })\n\n    def check_alerts(self):\n        if len(self.recent_predictions) < 100:\n            return []\n\n        preds = list(self.recent_predictions)\n        alerts = []\n\n        # Check 1: Fraud rate anomaly\n        current_fraud_rate = sum(1 for p in preds if p[\"is_fraud\"]) / len(preds)\n        if current_fraud_rate > self.baseline_fraud_rate * 3:\n            alerts.append({\n                \"type\": \"HIGH_FRAUD_RATE\",\n                \"message\": \"Fraud rate \" + str(round(current_fraud_rate * 100, 1)) + \"% vs baseline 2%\",\n                \"action\": \"INVESTIGATE - possible data drift or real fraud spike\"\n            })\n\n        # Check 2: Score distribution shift\n        scores = [p[\"score\"] for p in preds]\n        if np.std(scores) < 0.01:\n            alerts.append({\n                \"type\": \"COLLAPSED_SCORES\",\n                \"message\": \"All predictions are nearly identical\",\n                \"action\": \"ROLLBACK - model may be broken\"\n            })\n\n        return alerts\n\n# Simulate monitoring\nmonitor = FraudModelMonitor()\nnp.random.seed(42)\nfor _ in range(1000):\n    score = np.random.beta(2, 50)\n    monitor.log_prediction(score, score > 0.5)\n\nalerts = monitor.check_alerts()\nfor a in alerts:\n    print(\"[\" + a[\"type\"] + \"] \" + a[\"message\"])\n    print(\"  Action: \" + a[\"action\"])",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Financial Fraud Detection Systems",
        content: "**Financial institutions** operate some of the most sophisticated model monitoring systems in the world, because the consequences of failure are enormous:\n\n- **Real-time Monitoring** — Banks like JPMorgan and Capital One monitor fraud models on every single transaction. When a credit card is swiped, the model must respond in under 50ms with a fraud score. Any latency spike means transactions get delayed, which costs the bank money and frustrates customers.\n- **Concept Drift** — Fraudsters constantly change tactics. A model trained to detect stolen credit card numbers might miss a new scheme using synthetic identities. Drift detection catches when the model's accuracy starts dropping on new fraud patterns.\n- **Regulatory Requirements** — Financial regulators require banks to prove their models are fair and accurate. Monitoring systems generate compliance reports showing model performance across different demographic groups.\n- **Seasonal Patterns** — Holiday shopping, tax season, and travel seasons all change normal transaction patterns. Monitoring systems must distinguish between legitimate seasonal shifts and actual fraud pattern changes.\n- **Cost of Failure** — A false negative (missing real fraud) costs the bank the fraud amount. A false positive (blocking a legitimate transaction) costs customer trust. Both are monitored closely with dollar-value tracking.\n\nAt scale, a 0.1% change in false positive rate can mean millions of dollars in blocked legitimate transactions. This is why monitoring is not optional — it is a core part of the ML system.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "mlops-monitoring-q1",
          question: "What is 'data drift' in the context of ML monitoring?",
          options: [
            { id: "a", text: "When the model's code has bugs" },
            { id: "b", text: "When the distribution of real-world input data changes compared to training data" },
            { id: "c", text: "When the server runs out of memory" },
            { id: "d", text: "When the model is deployed to a new region" },
          ],
          correctOptionId: "b",
          explanation: "Data drift occurs when the statistical distribution of production data diverges from what the model was trained on. For example, if average user age shifts from 25 to 40 after a marketing campaign, features the model relies on no longer match training patterns, leading to degraded predictions.",
        },
        {
          id: "mlops-monitoring-q2",
          question: "Why can an ML model fail silently (without error messages)?",
          options: [
            { id: "a", text: "Because Python does not have error handling" },
            { id: "b", text: "Because the model still produces predictions — they are just increasingly wrong as conditions change" },
            { id: "c", text: "Because ML models never fail" },
            { id: "d", text: "Because monitoring tools are not available" },
          ],
          correctOptionId: "b",
          explanation: "Unlike traditional software that crashes when something is wrong, ML models continue to produce predictions even when the underlying data has changed. A model might predict with 90% confidence but be completely wrong. Only monitoring can detect this silent degradation.",
        },
        {
          id: "mlops-monitoring-q3",
          question: "What statistical test is commonly used to detect distribution drift?",
          options: [
            { id: "a", text: "T-test (comparing means only)" },
            { id: "b", text: "Kolmogorov-Smirnov test (comparing full distributions)" },
            { id: "c", text: "Chi-squared test (only for categorical data)" },
            { id: "d", text: "No statistical test is needed — visual inspection is enough" },
          ],
          correctOptionId: "b",
          explanation: "The Kolmogorov-Smirnov (KS) test compares the entire shape of two distributions, not just their means. This is important because drift can change the spread or skew of data without changing the average. The KS test catches all types of distributional shifts.",
        },
      ],
    },
  },
  {
    slug: "experiment-tracking",
    title: "Experiment Tracking",
    order: 4,
    sections: [
      {
        type: "explanation",
        title: "What Is Experiment Tracking?",
        content: "Experiment tracking is the practice of systematically recording every detail of your ML experiments — the data used, hyperparameters tried, code version, metrics achieved, and artifacts produced.\n\nImagine trying 50 different model configurations over three weeks. Without tracking, you will inevitably ask yourself: \"Which combination of learning rate, batch size, and architecture gave me the best results?\" Experiment tracking answers that question instantly.\n\n**What to track for every experiment:**\n\n- **Parameters** — Learning rate, batch size, number of layers, regularization strength\n- **Metrics** — Accuracy, loss, precision, recall, training time\n- **Artifacts** — The trained model file, plots, confusion matrix images\n- **Code Version** — Which Git commit was used for this run\n- **Data Version** — Which version of the training data was used\n- **Environment** — Python version, library versions, GPU type\n\n**Popular tools:**\n\n- **MLflow** — Open-source, self-hosted or cloud, the most widely used tool\n- **Weights & Biases (W&B)** — Cloud-based with beautiful visualizations\n- **Neptune.ai** — Enterprise-focused experiment tracking\n- **TensorBoard** — Built into TensorFlow, great for deep learning\n\nThink of experiment tracking as a lab notebook for machine learning. Scientists document every experiment meticulously — ML engineers should too.",
      },
      {
        type: "daily-example",
        title: "A/B Testing on a Website",
        content: "Experiment tracking in ML is very similar to A/B testing on a website — something you encounter every day without realizing it:\n\n**The A/B Test (Website Experiment):**\n- A company wants to know: does a green button or blue button get more clicks?\n- They show Button A (green) to 50% of visitors and Button B (blue) to the other 50%\n- They track the click-through rate for each group\n- After enough data, they pick the winner\n\n**The ML Experiment:**\n- An ML engineer wants to know: does a learning rate of 0.01 or 0.001 give better accuracy?\n- They train Model A (lr=0.01) and Model B (lr=0.001)\n- They track accuracy, loss, and training time for each\n- They compare results and pick the winner\n\n**Why Tracking Matters:**\n- A/B tests without tracking are useless. If you did not record the results, you cannot pick a winner.\n- Similarly, ML experiments without tracking lead to wasted time. You end up re-running experiments you already tried because you cannot remember the results.\n\n**The Scale Problem:**\n- A small website might run 5 A/B tests a month\n- A serious ML project might run 500 experiments a month\n- Without systematic tracking, you drown in results and lose track of what works\n\nEvery time Netflix changes their thumbnail images, Google tweaks search rankings, or Spotify adjusts recommendations, they are running tracked experiments. The winners get deployed, the losers get logged for future reference.",
      },
      {
        type: "diagram",
        title: "Experiment Tracking Workflow",
        content: "How experiments flow from idea to deployment",
        metadata: {
          mermaidCode: "graph TD\n    IDEA[\"Hypothesis\"] --> CONFIG[\"Configure Experiment\"]\n    CONFIG --> RUN[\"Run Training\"]\n    RUN --> LOG[\"Log to Tracking Server\"]\n    LOG --> PARAMS[\"Parameters\"]\n    LOG --> METRICS[\"Metrics\"]\n    LOG --> ARTS[\"Artifacts\"]\n    LOG --> CODE[\"Code Version\"]\n    PARAMS --> COMPARE[\"Compare Experiments\"]\n    METRICS --> COMPARE\n    COMPARE --> BEST{\"Best Model?\"}\n    BEST -->|Yes| REG[\"Register in Model Registry\"]\n    BEST -->|No| IDEA\n    REG --> DEPLOY[\"Deploy to Production\"]\n    style IDEA fill:#fefce8,stroke:#eab308\n    style RUN fill:#eff6ff,stroke:#3b82f6\n    style LOG fill:#f5f3ff,stroke:#8b5cf6\n    style COMPARE fill:#fefce8,stroke:#eab308\n    style REG fill:#f0fdf4,stroke:#22c55e\n    style DEPLOY fill:#f0fdf4,stroke:#22c55e",
          caption: "Each experiment logs parameters, metrics, and artifacts to a tracking server. Engineers compare experiments to find the best model, which gets registered and deployed.",
        },
      },
      {
        type: "code-example",
        title: "Tracking Experiments with MLflow",
        content: "Here is a complete example of using MLflow to track ML experiments. MLflow is the most popular open-source experiment tracking tool:",
        metadata: {
          language: "python",
          code: "import mlflow\nimport mlflow.sklearn\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score, precision_score, recall_score\nfrom sklearn.datasets import make_classification\nimport numpy as np\n\n# Create a sample dataset\nX, y = make_classification(\n    n_samples=1000, n_features=20, n_classes=2, random_state=42\n)\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42\n)\n\n# Set the experiment name\nmlflow.set_experiment(\"fraud-detection-v2\")\n\n# Define hyperparameter combinations to try\nconfigs = [\n    {\"n_estimators\": 50, \"max_depth\": 5},\n    {\"n_estimators\": 100, \"max_depth\": 10},\n    {\"n_estimators\": 200, \"max_depth\": 15},\n    {\"n_estimators\": 100, \"max_depth\": 5},\n]\n\nbest_accuracy = 0\nbest_run_id = None\n\nfor config in configs:\n    # Start a new MLflow run for each experiment\n    with mlflow.start_run(run_name=\"rf-\" + str(config[\"n_estimators\"]) + \"-\" + str(config[\"max_depth\"])):\n\n        # Log parameters\n        mlflow.log_param(\"n_estimators\", config[\"n_estimators\"])\n        mlflow.log_param(\"max_depth\", config[\"max_depth\"])\n        mlflow.log_param(\"model_type\", \"RandomForest\")\n\n        # Train model\n        model = RandomForestClassifier(\n            n_estimators=config[\"n_estimators\"],\n            max_depth=config[\"max_depth\"],\n            random_state=42\n        )\n        model.fit(X_train, y_train)\n\n        # Evaluate\n        predictions = model.predict(X_test)\n        accuracy = accuracy_score(y_test, predictions)\n        precision = precision_score(y_test, predictions)\n        recall = recall_score(y_test, predictions)\n\n        # Log metrics\n        mlflow.log_metric(\"accuracy\", accuracy)\n        mlflow.log_metric(\"precision\", precision)\n        mlflow.log_metric(\"recall\", recall)\n\n        # Log the model artifact\n        mlflow.sklearn.log_model(model, \"model\")\n\n        print(\n            \"Config: \" + str(config)\n            + \" | Accuracy: \" + str(round(accuracy, 4))\n            + \" | Precision: \" + str(round(precision, 4))\n        )\n\n        # Track best model\n        if accuracy > best_accuracy:\n            best_accuracy = accuracy\n            best_run_id = mlflow.active_run().info.run_id\n\nprint(\"\\nBest run ID: \" + str(best_run_id))\nprint(\"Best accuracy: \" + str(round(best_accuracy, 4)))\n\n# View results in MLflow UI: mlflow ui --port 5000",
          filename: "experiment_tracking.py",
        },
      },
      {
        type: "exercise",
        title: "Track Your Own Experiments",
        content: "Practice systematic experiment tracking",
        metadata: {
          prompt: "Design and implement an experiment tracking workflow for a text classification model. (1) Define 4 different configurations to try (vary model type, hyperparameters, or preprocessing). (2) Write code that trains each configuration and logs all parameters, metrics, and the model. (3) Write a comparison function that prints a summary table of all experiments. (4) Identify the best model and explain why you chose it.",
          hints: [
            "Try varying: model type (LogisticRegression vs SVM), text preprocessing (with/without stopword removal), vectorizer (CountVectorizer vs TfidfVectorizer)",
            "Log at least: accuracy, precision, recall, f1_score, training_time",
            "Create a pandas DataFrame to compare all experiments side by side",
            "Consider the trade-off between accuracy and training time when picking the best model",
          ],
          sampleSolution: "import time\nimport pandas as pd\nfrom sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import LinearSVC\nfrom sklearn.metrics import accuracy_score, f1_score\n\n# Sample data\ntexts = [\"great product love it\", \"terrible waste of money\",\n         \"amazing quality\", \"broke after one day\",\n         \"highly recommend\", \"do not buy this\"] * 50\nlabels = [1, 0, 1, 0, 1, 0] * 50\n\n# Experiment configs\nconfigs = [\n    {\"name\": \"LR+Count\", \"vectorizer\": CountVectorizer(), \"model\": LogisticRegression()},\n    {\"name\": \"LR+TfIdf\", \"vectorizer\": TfidfVectorizer(), \"model\": LogisticRegression()},\n    {\"name\": \"SVM+Count\", \"vectorizer\": CountVectorizer(), \"model\": LinearSVC()},\n    {\"name\": \"SVM+TfIdf\", \"vectorizer\": TfidfVectorizer(), \"model\": LinearSVC()},\n]\n\nresults = []\nfor cfg in configs:\n    start = time.time()\n    X = cfg[\"vectorizer\"].fit_transform(texts)\n    cfg[\"model\"].fit(X, labels)\n    preds = cfg[\"model\"].predict(X)\n    elapsed = time.time() - start\n\n    results.append({\n        \"experiment\": cfg[\"name\"],\n        \"accuracy\": round(accuracy_score(labels, preds), 4),\n        \"f1_score\": round(f1_score(labels, preds), 4),\n        \"train_time_ms\": round(elapsed * 1000, 1)\n    })\n\n# Compare all experiments\ndf = pd.DataFrame(results)\nprint(df.to_string(index=False))\n\nbest = df.loc[df[\"f1_score\"].idxmax()]\nprint(\"\\nBest experiment:\", best[\"experiment\"])",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Spotify's Experimentation Platform",
        content: "**Spotify** runs one of the most advanced experimentation platforms in the world, powering personalization for 600+ million users:\n\n- **Thousands of Experiments** — At any given time, Spotify is running hundreds of concurrent experiments. Every feature you see — Discover Weekly, Daily Mix, podcast recommendations — was validated through rigorous experimentation.\n- **COMET (Centralized Online Metrics & Experimentation Tracking)** — Spotify built an internal platform that tracks every experiment's parameters, metrics, and outcomes. Engineers can search past experiments to avoid re-running the same configurations.\n- **Multi-Armed Bandits** — Instead of simple A/B tests, Spotify uses bandit algorithms that automatically shift traffic toward the winning variant as data comes in, rather than waiting for the experiment to end.\n- **Guardrail Metrics** — Every experiment has \"guardrails\" — metrics that must NOT degrade. For example, a new recommendation algorithm might improve discovery but must not decrease overall listening time. If any guardrail is violated, the experiment is automatically stopped.\n- **Experiment Velocity** — The ability to run more experiments faster is a competitive advantage. Spotify's platform reduced experiment setup from days to hours, allowing teams to iterate much faster.\n\nThe lesson: in a data-driven company, the speed at which you can run, track, and learn from experiments directly determines how fast you can improve your product.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "mlops-experiment-q1",
          question: "Why is experiment tracking important in ML?",
          options: [
            { id: "a", text: "It is not important — just remember which model worked best" },
            { id: "b", text: "It systematically records parameters, metrics, and artifacts so you can reproduce and compare results" },
            { id: "c", text: "It only matters for deep learning, not traditional ML" },
            { id: "d", text: "It is only useful for academic research papers" },
          ],
          correctOptionId: "b",
          explanation: "With dozens or hundreds of experiments, human memory is unreliable. Experiment tracking creates a searchable record of everything you tried, what worked, and why. It enables reproducibility, comparison, and knowledge sharing across teams.",
        },
        {
          id: "mlops-experiment-q2",
          question: "What should you log in an ML experiment besides metrics?",
          options: [
            { id: "a", text: "Only the final accuracy number is needed" },
            { id: "b", text: "Parameters, code version, data version, environment details, and model artifacts" },
            { id: "c", text: "Only the model file" },
            { id: "d", text: "Only the training data" },
          ],
          correctOptionId: "b",
          explanation: "Full reproducibility requires logging everything: hyperparameters (to recreate the config), code version (to recreate the logic), data version (to recreate the training set), environment (to match dependencies), and artifacts (to use the model without retraining).",
        },
        {
          id: "mlops-experiment-q3",
          question: "What is a model registry in the context of experiment tracking?",
          options: [
            { id: "a", text: "A government database of AI models" },
            { id: "b", text: "A versioned store where production-ready models are registered, versioned, and promoted through stages" },
            { id: "c", text: "A list of all Python packages needed for training" },
            { id: "d", text: "A log of all failed experiments" },
          ],
          correctOptionId: "b",
          explanation: "A model registry is like Git for models. It stores versioned model artifacts with metadata, and supports lifecycle stages like 'staging', 'production', and 'archived'. Teams can promote the best experiment's model to production through the registry.",
        },
      ],
    },
  },
];
