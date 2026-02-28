import type { Topic } from "@/types/module";

export const dataEngineeringTopics: Topic[] = [
  {
    slug: "data-pipelines",
    title: "Data Pipelines & ETL",
    order: 1,
    sections: [
      {
        type: "explanation",
        title: "What Are Data Pipelines & ETL?",
        content: "A data pipeline is a series of steps that move data from one place to another, transforming it along the way. The most common pattern is called **ETL** — Extract, Transform, Load:\n\n- **Extract** — Pull raw data from various sources (databases, APIs, files, sensors)\n- **Transform** — Clean, filter, reshape, and enrich the data so it is useful\n- **Load** — Store the processed data in a destination (data warehouse, database, dashboard)\n\nWhy does this matter? Raw data is messy. It comes in different formats, contains errors, and lives in many places. Data pipelines automate the work of turning chaotic raw data into clean, reliable datasets that AI models and analysts can actually use.\n\nThink of a data pipeline as a factory assembly line — raw materials come in one end, go through multiple processing stations, and finished products come out the other end. Without pipelines, data engineers would have to manually run every step, which is slow and error-prone.",
      },
      {
        type: "daily-example",
        title: "Making a Smoothie is an ETL Pipeline",
        content: "Imagine making a morning smoothie. This is exactly how ETL works:\n\n**Extract (Gather Ingredients):**\n- Grab bananas from the counter\n- Get yogurt from the fridge\n- Pull frozen berries from the freezer\n- Take spinach from the produce drawer\n\nEach ingredient comes from a different source, just like data comes from different databases and APIs.\n\n**Transform (Blend & Process):**\n- Peel the banana (cleaning data)\n- Measure the right amounts (filtering data)\n- Blend everything together (joining datasets)\n- Add honey to taste (enriching data)\n\nYou are changing raw ingredients into a new, more useful form.\n\n**Load (Pour & Serve):**\n- Pour the smoothie into a glass (load into a dashboard)\n- Store leftovers in the fridge (save to a data warehouse)\n\nThe result is a delicious, ready-to-consume product — just like a clean, query-ready dataset!",
      },
      {
        type: "diagram",
        title: "ETL Pipeline Architecture",
        content: "How data flows through an ETL pipeline",
        metadata: {
          mermaidCode: "graph LR\n    A[\"Data Sources\"] --> B[\"Extract\"]\n    B --> C[\"Transform\"]\n    C --> D[\"Load\"]\n    A1[\"Database\"] --> A\n    A2[\"APIs\"] --> A\n    A3[\"Files / CSV\"] --> A\n    C --> C1[\"Clean & Validate\"]\n    C --> C2[\"Join & Enrich\"]\n    C --> C3[\"Aggregate\"]\n    D --> D1[\"Data Warehouse\"]\n    D --> D2[\"Dashboard\"]\n    D --> D3[\"ML Models\"]\n    style A fill:#fef2f2,stroke:#ef4444\n    style B fill:#fefce8,stroke:#eab308\n    style C fill:#eff6ff,stroke:#3b82f6\n    style D fill:#f0fdf4,stroke:#22c55e",
          caption: "Data is extracted from multiple sources, transformed through cleaning and enrichment, then loaded into destinations for analytics and ML",
        },
      },
      {
        type: "code-example",
        title: "Building a Simple ETL Pipeline with Pandas",
        content: "Here is a practical ETL pipeline that extracts sales data, transforms it by cleaning and aggregating, then loads the results:",
        metadata: {
          language: "python",
          code: "import pandas as pd\n\n# === EXTRACT ===\n# Pull data from a CSV source (could also be an API or database)\nraw_data = pd.DataFrame({\n    \"date\": [\"2024-01-01\", \"2024-01-01\", \"2024-01-02\", \"2024-01-02\", \"2024-01-03\"],\n    \"product\": [\"Widget A\", \"Widget B\", \"Widget A\", None, \"Widget B\"],\n    \"revenue\": [100, 200, 150, -50, 300],\n    \"region\": [\"US\", \"EU\", \"US\", \"EU\", \"US\"]\n})\nprint(\"RAW DATA:\")\nprint(raw_data)\nprint()\n\n# === TRANSFORM ===\n# Step 1: Remove rows with missing product names\ncleaned = raw_data.dropna(subset=[\"product\"])\n\n# Step 2: Filter out invalid revenue (negative values)\ncleaned = cleaned[cleaned[\"revenue\"] > 0]\n\n# Step 3: Convert date strings to proper datetime\ncleaned[\"date\"] = pd.to_datetime(cleaned[\"date\"])\n\n# Step 4: Aggregate — total revenue by product\nsummary = cleaned.groupby(\"product\")[\"revenue\"].agg([\"sum\", \"mean\", \"count\"])\nsummary.columns = [\"total_revenue\", \"avg_revenue\", \"num_sales\"]\n\nprint(\"TRANSFORMED DATA:\")\nprint(summary)\nprint()\n\n# === LOAD ===\n# Save to a CSV file (in real life, this would go to a data warehouse)\nsummary.to_csv(\"daily_revenue_summary.csv\")\nprint(\"Pipeline complete! Data loaded to daily_revenue_summary.csv\")",
          filename: "etl_pipeline.py",
        },
      },
      {
        type: "exercise",
        title: "Build Your Own Data Pipeline",
        content: "Design and code a data pipeline",
        metadata: {
          prompt: "You have raw user activity logs with fields: user_id, action (click, view, purchase), timestamp, and page. Build an ETL pipeline that: (1) Extracts the raw logs, (2) Transforms them by filtering only purchase actions and counting purchases per user, (3) Loads the result into a summary DataFrame. Bonus: identify the top 3 users by purchase count.",
          hints: [
            "Create a DataFrame with sample log data using pd.DataFrame()",
            "Use df[df['action'] == 'purchase'] to filter purchase events",
            "Use groupby('user_id').size() to count purchases per user",
            "Use .nlargest(3) to find the top 3 users",
          ],
          sampleSolution: "import pandas as pd\n\n# EXTRACT\nlogs = pd.DataFrame({\n    \"user_id\": [\"u1\", \"u2\", \"u1\", \"u3\", \"u2\", \"u1\", \"u3\", \"u2\", \"u1\", \"u4\"],\n    \"action\": [\"view\", \"click\", \"purchase\", \"view\", \"purchase\", \"purchase\", \"purchase\", \"view\", \"purchase\", \"click\"],\n    \"timestamp\": pd.date_range(\"2024-01-01\", periods=10, freq=\"h\"),\n    \"page\": [\"home\", \"product\", \"checkout\", \"home\", \"checkout\", \"checkout\", \"checkout\", \"product\", \"checkout\", \"home\"]\n})\n\n# TRANSFORM\npurchases = logs[logs[\"action\"] == \"purchase\"]\nuser_purchase_counts = purchases.groupby(\"user_id\").size().reset_index(name=\"purchase_count\")\ntop_users = user_purchase_counts.nlargest(3, \"purchase_count\")\n\n# LOAD\nprint(\"Purchase Summary:\")\nprint(user_purchase_counts)\nprint(\"\\nTop 3 Buyers:\")\nprint(top_users)",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Uber's Real-Time Data Platform",
        content: "**Uber** processes over **100 petabytes of data** using massive data pipelines:\n\n- **Ride Matching Pipeline** — Every ride request triggers an ETL pipeline that extracts your location, nearby drivers, traffic data, and pricing history, transforms it into a match score, and loads the result into the dispatch system — all in under 2 seconds\n- **Surge Pricing ETL** — Extracts real-time demand signals from millions of ride requests, transforms them into supply/demand ratios per area, and loads dynamic pricing into the app\n- **Data Quality Checks** — Uber runs thousands of automated tests on their pipelines to catch data issues before they affect pricing or matching\n- **Apache Spark** — Uber built their pipeline infrastructure on Spark, processing trillions of events per day\n\nThe simple ETL pattern you just learned scales from a personal project to one of the largest data platforms in the world. The concepts are identical — only the volume changes.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "de-pipelines-q1",
          question: "What does the 'T' in ETL stand for, and what does it do?",
          options: [
            { id: "a", text: "Transfer — move data between servers" },
            { id: "b", text: "Transform — clean, reshape, and enrich data" },
            { id: "c", text: "Test — validate the data for errors" },
            { id: "d", text: "Train — teach a machine learning model" },
          ],
          correctOptionId: "b",
          explanation: "Transform is the middle step of ETL where raw data is cleaned, filtered, joined, aggregated, and reshaped into a useful format. It is the most important step because raw data is almost never ready to use directly.",
        },
        {
          id: "de-pipelines-q2",
          question: "Why are data pipelines automated instead of run manually?",
          options: [
            { id: "a", text: "Manual processing is actually preferred in industry" },
            { id: "b", text: "Automation ensures consistency, speed, and reliability at scale" },
            { id: "c", text: "Python cannot process data without automation" },
            { id: "d", text: "Automation is only needed for very small datasets" },
          ],
          correctOptionId: "b",
          explanation: "Automated pipelines run on schedules, handle errors gracefully, process millions of records consistently, and free engineers from repetitive work. Manual pipelines are too slow and error-prone for production systems.",
        },
        {
          id: "de-pipelines-q3",
          question: "In a real ETL pipeline, what should happen when extracted data contains missing values?",
          options: [
            { id: "a", text: "Ignore the missing values and load the data as-is" },
            { id: "b", text: "Delete the entire dataset and start over" },
            { id: "c", text: "Handle them in the Transform step — fill, drop, or flag them" },
            { id: "d", text: "Missing values never occur in real data" },
          ],
          correctOptionId: "c",
          explanation: "The Transform step is where data quality issues like missing values are addressed. Depending on the use case, you might fill them with defaults, drop those rows, or flag them for review. Never ignore data quality problems!",
        },
      ],
    },
  },
  {
    slug: "streaming-data",
    title: "Streaming Data & Kafka",
    order: 2,
    relatedDemoSlug: "kafka-pipeline",
    sections: [
      {
        type: "explanation",
        title: "What Is Streaming Data?",
        content: "Streaming data is data that is generated continuously and processed in real time, as opposed to batch processing where you collect data first and process it later.\n\n**Batch Processing** is like receiving all your mail at the end of the week — you deal with everything at once.\n**Stream Processing** is like receiving texts throughout the day — you handle each message as it arrives.\n\n**Apache Kafka** is the most popular platform for streaming data. Think of Kafka as a super-powered post office:\n\n- **Producers** — Applications that send messages (write data to Kafka)\n- **Topics** — Categories that organize messages (like mailboxes for different departments)\n- **Consumers** — Applications that read and process messages\n- **Brokers** — Kafka servers that store and deliver messages reliably\n\nKafka can handle **millions of messages per second** while ensuring no message is lost. Companies like LinkedIn, Netflix, and Uber rely on Kafka to process real-time events at massive scale.\n\nThe key advantage of streaming is **low latency** — you see results in seconds or milliseconds instead of waiting hours for a batch job to finish.",
      },
      {
        type: "daily-example",
        title: "Live Sports Score Updates",
        content: "Think about following a live football or cricket match on your phone. That experience is a perfect example of streaming data:\n\n**The Producers (Data Sources):**\n- A referee signals a goal\n- The official scorer enters it into the system\n- Sensors on players track their speed and position\n\n**The Stream (Kafka Topic):**\n- Every event (goal, foul, substitution) is published to a \"match-events\" stream\n- The events flow in real time, one by one\n- Thousands of different consumers can read from the same stream simultaneously\n\n**The Consumers (Your Phone App):**\n- The score updates instantly on your screen\n- Push notifications fire for goals\n- Live statistics update (possession, shots on target)\n- Fantasy sports apps recalculate points\n- Betting odds adjust in real time\n\nAll of these consumers are reading from the same stream of events but doing different things with the data. That is the power of streaming architecture — one data source, many real-time applications.\n\nNow contrast this with batch processing: imagine only getting the final score after the game ends. Not very exciting!",
      },
      {
        type: "diagram",
        title: "Kafka Streaming Architecture",
        content: "How messages flow through a Kafka-based streaming system",
        metadata: {
          mermaidCode: "graph LR\n    P1[\"Producer: Web App\"] --> T1[\"Topic: user-clicks\"]\n    P2[\"Producer: Mobile App\"] --> T1\n    P3[\"Producer: IoT Sensors\"] --> T2[\"Topic: sensor-data\"]\n    T1 --> C1[\"Consumer: Analytics\"]\n    T1 --> C2[\"Consumer: ML Model\"]\n    T1 --> C3[\"Consumer: Alerts\"]\n    T2 --> C4[\"Consumer: Dashboard\"]\n    T2 --> C2\n    KB[\"Kafka Broker Cluster\"] --- T1\n    KB --- T2\n    style P1 fill:#fef2f2,stroke:#ef4444\n    style P2 fill:#fef2f2,stroke:#ef4444\n    style P3 fill:#fef2f2,stroke:#ef4444\n    style T1 fill:#fefce8,stroke:#eab308\n    style T2 fill:#fefce8,stroke:#eab308\n    style KB fill:#eff6ff,stroke:#3b82f6\n    style C1 fill:#f0fdf4,stroke:#22c55e\n    style C2 fill:#f0fdf4,stroke:#22c55e\n    style C3 fill:#f0fdf4,stroke:#22c55e\n    style C4 fill:#f0fdf4,stroke:#22c55e",
          caption: "Producers publish messages to Kafka topics. Multiple consumers independently read from the same topics for different purposes.",
        },
      },
      {
        type: "code-example",
        title: "Kafka Producer & Consumer Concepts in Python",
        content: "This example demonstrates the core Kafka concepts using the kafka-python library. Even without a running Kafka cluster, you can understand the pattern:",
        metadata: {
          language: "python",
          code: "# Kafka Producer — sends messages to a topic\n# In real life, this runs in your web app or data source\n\nfrom kafka import KafkaProducer\nimport json\nfrom datetime import datetime\n\n# Connect to Kafka broker\nproducer = KafkaProducer(\n    bootstrap_servers=[\"localhost:9092\"],\n    value_serializer=lambda v: json.dumps(v).encode(\"utf-8\")\n)\n\n# Simulate sending user click events\ndef send_click_event(user_id, page, action):\n    event = {\n        \"user_id\": user_id,\n        \"page\": page,\n        \"action\": action,\n        \"timestamp\": datetime.now().isoformat()\n    }\n    producer.send(\"user-clicks\", value=event)\n    print(\"Sent event:\", event)\n\n# Send some events\nsend_click_event(\"user_123\", \"/products\", \"view\")\nsend_click_event(\"user_456\", \"/checkout\", \"purchase\")\nsend_click_event(\"user_123\", \"/checkout\", \"purchase\")\n\n\n# Kafka Consumer — reads messages from a topic\n# In real life, this runs in your analytics or ML service\n\nfrom kafka import KafkaConsumer\n\nconsumer = KafkaConsumer(\n    \"user-clicks\",\n    bootstrap_servers=[\"localhost:9092\"],\n    value_deserializer=lambda m: json.loads(m.decode(\"utf-8\")),\n    auto_offset_reset=\"earliest\"\n)\n\n# Process events as they arrive in real time\npurchase_count = 0\nfor message in consumer:\n    event = message.value\n    print(\"Received:\", event)\n    if event[\"action\"] == \"purchase\":\n        purchase_count += 1\n        print(\"Total purchases so far:\", purchase_count)",
          filename: "kafka_streaming.py",
        },
      },
      {
        type: "exercise",
        title: "Design a Streaming Pipeline",
        content: "Think through a real-time data architecture",
        metadata: {
          prompt: "Design a streaming data pipeline for a ride-sharing app (like Uber or Lyft). Identify: (1) What are the producers (data sources)? (2) What Kafka topics would you create? (3) What consumers would process the data? Write pseudocode or Python code showing how a driver location event would flow through the system.",
          hints: [
            "Producers could include: driver app (location), rider app (ride requests), payment system",
            "Topics might include: driver-locations, ride-requests, ride-events, payments",
            "Consumers could include: matching service, surge pricing, ETA calculator, analytics dashboard",
            "Think about which consumers need which topics",
          ],
          sampleSolution: "import json\nfrom datetime import datetime\n\n# Define our Kafka topics\nTOPICS = [\"driver-locations\", \"ride-requests\", \"ride-events\", \"payments\"]\n\n# PRODUCER: Driver app sends location every 5 seconds\ndef publish_driver_location(driver_id, lat, lng):\n    event = {\n        \"driver_id\": driver_id,\n        \"lat\": lat,\n        \"lng\": lng,\n        \"timestamp\": datetime.now().isoformat(),\n        \"status\": \"available\"\n    }\n    # producer.send(\"driver-locations\", value=event)\n    print(\"Published to driver-locations:\", event)\n\n# PRODUCER: Rider requests a ride\ndef publish_ride_request(rider_id, pickup_lat, pickup_lng):\n    event = {\n        \"rider_id\": rider_id,\n        \"pickup\": {\"lat\": pickup_lat, \"lng\": pickup_lng},\n        \"timestamp\": datetime.now().isoformat()\n    }\n    # producer.send(\"ride-requests\", value=event)\n    print(\"Published to ride-requests:\", event)\n\n# CONSUMER 1: Matching service reads both topics\ndef matching_consumer(driver_event, ride_event):\n    distance = abs(driver_event[\"lat\"] - ride_event[\"pickup\"][\"lat\"])\n    print(\"Match score:\", 1.0 / (1.0 + distance))\n\n# CONSUMER 2: Surge pricing reads ride-requests volume\ndef surge_pricing_consumer(requests_per_minute, drivers_available):\n    ratio = requests_per_minute / max(drivers_available, 1)\n    surge = max(1.0, ratio * 1.2)\n    print(\"Surge multiplier:\", round(surge, 2))\n\n# Simulate the flow\npublish_driver_location(\"D100\", 37.7749, -122.4194)\npublish_ride_request(\"R200\", 37.7750, -122.4180)",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "LinkedIn's Real-Time Activity Feed",
        content: "**LinkedIn** is where Apache Kafka was originally created, and they use it to power their entire real-time data infrastructure:\n\n- **Activity Feed** — When you post, like, or comment, that event is published to Kafka. Kafka then fans it out to all your connections' feeds in real time. With 900+ million members, this means billions of events per day.\n- **Who Viewed Your Profile** — Every profile view is a Kafka event. Consumers process these events to update the \"who viewed you\" section, calculate profile view trends, and trigger notification emails.\n- **Job Recommendations** — As you browse jobs, click events stream into Kafka. A real-time ML consumer updates your recommendation model within seconds, so the next page of results is already personalized.\n- **Scale** — LinkedIn's Kafka infrastructure handles over **7 trillion messages per day** across multiple data centers.\n\nKafka was built at LinkedIn because batch processing (running analytics once a day) was too slow for a social network where engagement depends on instant updates. The streaming architecture you just learned is the same one powering LinkedIn's entire platform.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "de-streaming-q1",
          question: "What is the main advantage of stream processing over batch processing?",
          options: [
            { id: "a", text: "Stream processing is always cheaper to run" },
            { id: "b", text: "Stream processing delivers results in real time with low latency" },
            { id: "c", text: "Batch processing cannot handle large datasets" },
            { id: "d", text: "Stream processing uses less memory" },
          ],
          correctOptionId: "b",
          explanation: "The key advantage of stream processing is low latency — data is processed as it arrives, giving results in seconds or milliseconds. Batch processing collects data over time and processes it all at once, which means waiting hours for results.",
        },
        {
          id: "de-streaming-q2",
          question: "In Kafka, what is a 'topic'?",
          options: [
            { id: "a", text: "A database table where data is permanently stored" },
            { id: "b", text: "A named category or channel that organizes messages" },
            { id: "c", text: "A machine learning model that processes events" },
            { id: "d", text: "A consumer that reads messages" },
          ],
          correctOptionId: "b",
          explanation: "A Kafka topic is a named channel that categorizes messages. Producers write messages to specific topics, and consumers subscribe to the topics they care about. It is like a mailbox labeled for a specific department.",
        },
        {
          id: "de-streaming-q3",
          question: "Why can multiple consumers read from the same Kafka topic?",
          options: [
            { id: "a", text: "They cannot — each message can only be read once" },
            { id: "b", text: "Kafka duplicates the data for each consumer" },
            { id: "c", text: "Kafka retains messages, allowing independent consumers to each read the full stream" },
            { id: "d", text: "Only one consumer per topic is supported" },
          ],
          correctOptionId: "c",
          explanation: "Kafka retains messages for a configurable period (even after they are read). Each consumer group tracks its own position (offset) in the topic, so multiple consumers can independently read the same messages for different purposes — analytics, ML, alerting, etc.",
        },
      ],
    },
  },
  {
    slug: "data-warehousing",
    title: "Data Warehousing & Feature Stores",
    order: 3,
    sections: [
      {
        type: "explanation",
        title: "What Is a Data Warehouse?",
        content: "A **data warehouse** is a centralized repository that stores large volumes of structured data from multiple sources, optimized for fast analytical queries.\n\nThink of it this way:\n- A **regular database** (like PostgreSQL) is designed for transactions — quickly inserting and updating individual records (\"add item to cart\")\n- A **data warehouse** (like Snowflake, BigQuery, or Redshift) is designed for analytics — quickly scanning millions of rows to answer questions (\"what were total sales last quarter by region?\")\n\n**Key concepts:**\n\n- **Star Schema** — The most common warehouse design. A central \"fact\" table (e.g., sales transactions) is surrounded by \"dimension\" tables (e.g., products, customers, dates)\n- **OLAP vs OLTP** — OLAP (Online Analytical Processing) is what warehouses do. OLTP (Online Transaction Processing) is what regular databases do\n- **Feature Store** — A specialized data store for ML features. It serves precomputed features to models in real time, ensuring consistency between training and serving\n\nA feature store is like a data warehouse specifically designed for machine learning. Instead of raw data, it stores **features** — the processed inputs that ML models need to make predictions. This solves a huge problem: ensuring the same feature calculations are used during training and production serving.",
      },
      {
        type: "daily-example",
        title: "A Library Organizing Books by Category",
        content: "A data warehouse works exactly like a well-organized library:\n\n**The Raw Data (Books Arriving):**\n- Books arrive from many publishers (data sources)\n- They come in different formats — hardcover, paperback, e-books (different data formats)\n- Each has different metadata — author, genre, ISBN (different schemas)\n\n**The Warehouse (Organized Library):**\n- All books are cataloged in a central system (central data repository)\n- Books are organized by category: fiction, science, history (dimension tables)\n- A master index lets you search across all categories (star schema)\n- You can quickly find \"all science books published in 2024 by author X\" (analytical queries)\n\n**The Feature Store (Quick-Reference Section):**\n- The library has a special shelf near the front with pre-compiled reading lists (precomputed features)\n- \"Top 10 for book clubs\" — updated weekly (batch features)\n- \"Trending this week\" — updated daily (near-real-time features)\n- Librarians and the website both use the same lists (consistency between training and serving)\n\nJust as you would not dump all books in a random pile, you do not dump raw data into a warehouse. The organization IS the value.",
      },
      {
        type: "diagram",
        title: "Data Warehouse & Feature Store Architecture",
        content: "How data flows from sources through the warehouse to ML models",
        metadata: {
          mermaidCode: "graph TD\n    S1[\"Source: App DB\"] --> ETL[\"ETL Pipeline\"]\n    S2[\"Source: APIs\"] --> ETL\n    S3[\"Source: Logs\"] --> ETL\n    ETL --> DW[\"Data Warehouse\"]\n    DW --> FT[\"Fact Tables\"]\n    DW --> DT[\"Dimension Tables\"]\n    FT --> FS[\"Feature Store\"]\n    DT --> FS\n    FS --> TRAIN[\"Model Training\"]\n    FS --> SERVE[\"Model Serving\"]\n    DW --> BI[\"BI Dashboards\"]\n    DW --> AD[\"Ad-hoc Analytics\"]\n    style ETL fill:#fefce8,stroke:#eab308\n    style DW fill:#eff6ff,stroke:#3b82f6\n    style FS fill:#fdf2f8,stroke:#ec4899\n    style TRAIN fill:#f0fdf4,stroke:#22c55e\n    style SERVE fill:#f0fdf4,stroke:#22c55e\n    style BI fill:#f5f3ff,stroke:#8b5cf6\n    style AD fill:#f5f3ff,stroke:#8b5cf6",
          caption: "Data flows from sources through ETL into the warehouse. The feature store extracts ML-ready features, ensuring consistency between training and serving.",
        },
      },
      {
        type: "code-example",
        title: "SQL Analytics & Feature Engineering",
        content: "Here is how you would query a data warehouse using SQL and then prepare features for ML:",
        metadata: {
          language: "python",
          code: "import pandas as pd\nimport sqlite3\n\n# Create a simple data warehouse in SQLite\nconn = sqlite3.connect(\":memory:\")\n\n# === CREATE STAR SCHEMA ===\n# Fact table: sales transactions\nconn.execute(\"\"\"\n    CREATE TABLE fact_sales (\n        sale_id INTEGER PRIMARY KEY,\n        customer_id INTEGER,\n        product_id INTEGER,\n        date_id TEXT,\n        quantity INTEGER,\n        revenue REAL\n    )\n\"\"\")\n\n# Dimension table: products\nconn.execute(\"\"\"\n    CREATE TABLE dim_products (\n        product_id INTEGER PRIMARY KEY,\n        name TEXT,\n        category TEXT,\n        price REAL\n    )\n\"\"\")\n\n# Insert sample data\nconn.executemany(\"INSERT INTO dim_products VALUES (?, ?, ?, ?)\", [\n    (1, \"Widget A\", \"Electronics\", 29.99),\n    (2, \"Widget B\", \"Electronics\", 49.99),\n    (3, \"Gadget C\", \"Home\", 19.99),\n])\n\nconn.executemany(\"INSERT INTO fact_sales VALUES (?, ?, ?, ?, ?, ?)\", [\n    (1, 101, 1, \"2024-01-15\", 2, 59.98),\n    (2, 102, 2, \"2024-01-15\", 1, 49.99),\n    (3, 101, 3, \"2024-01-16\", 3, 59.97),\n    (4, 103, 1, \"2024-01-16\", 1, 29.99),\n    (5, 101, 2, \"2024-01-17\", 2, 99.98),\n])\n\n# === ANALYTICAL QUERY ===\n# Total revenue by product category\nquery = \"\"\"\n    SELECT p.category, SUM(s.revenue) as total_revenue,\n           COUNT(*) as num_transactions\n    FROM fact_sales s\n    JOIN dim_products p ON s.product_id = p.product_id\n    GROUP BY p.category\n    ORDER BY total_revenue DESC\n\"\"\"\nresult = pd.read_sql(query, conn)\nprint(\"Revenue by Category:\")\nprint(result)\n\n# === FEATURE ENGINEERING for ML ===\n# Create customer features for a recommendation model\nfeature_query = \"\"\"\n    SELECT customer_id,\n           COUNT(*) as total_purchases,\n           SUM(revenue) as total_spent,\n           AVG(revenue) as avg_order_value,\n           COUNT(DISTINCT product_id) as unique_products\n    FROM fact_sales\n    GROUP BY customer_id\n\"\"\"\nfeatures = pd.read_sql(feature_query, conn)\nprint(\"\\nCustomer Features for ML:\")\nprint(features)",
          filename: "data_warehouse_analytics.py",
        },
      },
      {
        type: "exercise",
        title: "Design a Star Schema",
        content: "Practice designing a data warehouse schema",
        metadata: {
          prompt: "Design a star schema for an online streaming service (like Netflix). Create: (1) A fact table for viewing events (what did users watch?), (2) Dimension tables for users, content, and time, (3) Write a SQL query to find the top 5 most-watched shows this month. Then write a feature engineering query that creates user features for a recommendation model.",
          hints: [
            "Fact table: fact_views with view_id, user_id, content_id, date_id, watch_duration_minutes",
            "Dimension tables: dim_users (user_id, name, plan_type), dim_content (content_id, title, genre), dim_date (date_id, month, year)",
            "For top shows: GROUP BY content, ORDER BY total watch time, LIMIT 5",
            "For user features: total hours watched, favorite genre, number of unique shows, average session length",
          ],
          sampleSolution: "-- STAR SCHEMA DESIGN\n\n-- Fact Table\nCREATE TABLE fact_views (\n    view_id INTEGER PRIMARY KEY,\n    user_id INTEGER,\n    content_id INTEGER,\n    date_id TEXT,\n    watch_duration_min INTEGER,\n    completed BOOLEAN\n);\n\n-- Dimension Tables\nCREATE TABLE dim_users (\n    user_id INTEGER PRIMARY KEY,\n    name TEXT,\n    plan_type TEXT,  -- free, basic, premium\n    signup_date TEXT\n);\n\nCREATE TABLE dim_content (\n    content_id INTEGER PRIMARY KEY,\n    title TEXT,\n    genre TEXT,\n    release_year INTEGER\n);\n\n-- Top 5 most-watched shows this month\nSELECT c.title, c.genre,\n       SUM(v.watch_duration_min) as total_minutes,\n       COUNT(DISTINCT v.user_id) as unique_viewers\nFROM fact_views v\nJOIN dim_content c ON v.content_id = c.content_id\nWHERE v.date_id LIKE '2024-01-%'\nGROUP BY c.content_id\nORDER BY total_minutes DESC\nLIMIT 5;\n\n-- User features for recommendation ML model\nSELECT u.user_id, u.plan_type,\n       COUNT(*) as total_views,\n       SUM(v.watch_duration_min) / 60.0 as total_hours,\n       AVG(v.watch_duration_min) as avg_session_min,\n       COUNT(DISTINCT v.content_id) as unique_shows\nFROM fact_views v\nJOIN dim_users u ON v.user_id = u.user_id\nGROUP BY u.user_id;",
          solutionLanguage: "sql",
        },
      },
      {
        type: "industry-use-case",
        title: "Airbnb's Data Platform",
        content: "**Airbnb** has built one of the most sophisticated data platforms in tech:\n\n- **Minerva (Metrics Layer)** — Airbnb's centralized metrics platform ensures everyone in the company calculates metrics like \"bookings\" and \"revenue\" the same way. Before Minerva, different teams had conflicting numbers for the same metric.\n- **Zipline (Feature Store)** — Airbnb built Zipline to serve ML features consistently. When the search ranking model needs features like \"average host response time\" or \"listing popularity score\", Zipline provides the same precomputed values for both training and real-time serving.\n- **Star Schema at Scale** — Airbnb's warehouse uses a star schema with fact tables for bookings, searches, and reviews, joined to dimension tables for listings, users, and locations. This powers dashboards used by thousands of employees daily.\n- **Data Quality** — Airbnb built automated systems that check warehouse data for anomalies every hour. If booking numbers suddenly drop, alerts fire before it affects decision-making.\n\nAirbnb's lesson for every data engineer: the value of a data warehouse is not just storing data — it is providing a single source of truth that the entire company can trust.",
      },
    ],
    quiz: {
      questions: [
        {
          id: "de-warehouse-q1",
          question: "What is the main difference between a regular database and a data warehouse?",
          options: [
            { id: "a", text: "A data warehouse is just a bigger database" },
            { id: "b", text: "Regular databases handle transactions; warehouses are optimized for analytical queries across large datasets" },
            { id: "c", text: "Data warehouses cannot store structured data" },
            { id: "d", text: "Regular databases are faster for all types of queries" },
          ],
          correctOptionId: "b",
          explanation: "Regular databases (OLTP) are optimized for fast individual transactions like inserts and updates. Data warehouses (OLAP) are optimized for scanning millions of rows to answer analytical questions. They serve fundamentally different purposes.",
        },
        {
          id: "de-warehouse-q2",
          question: "In a star schema, what is a 'fact table'?",
          options: [
            { id: "a", text: "A table that stores only true/false values" },
            { id: "b", text: "The central table containing measurable events or transactions" },
            { id: "c", text: "A lookup table with descriptive attributes" },
            { id: "d", text: "A temporary table used during ETL processing" },
          ],
          correctOptionId: "b",
          explanation: "The fact table is the center of a star schema. It contains measurable, quantitative data like sales transactions, click events, or bookings. It connects to dimension tables (products, users, dates) that provide descriptive context.",
        },
        {
          id: "de-warehouse-q3",
          question: "Why is a feature store important for ML systems?",
          options: [
            { id: "a", text: "It replaces the need for a data warehouse entirely" },
            { id: "b", text: "It stores raw data more efficiently than a database" },
            { id: "c", text: "It ensures the same feature values are used during training and production serving" },
            { id: "d", text: "It is only useful for storing model weights" },
          ],
          correctOptionId: "c",
          explanation: "A feature store solves the training-serving skew problem. If your model trains on features calculated one way but serves with features calculated differently, predictions will be wrong. Feature stores guarantee consistency across the entire ML lifecycle.",
        },
      ],
    },
  },
];
