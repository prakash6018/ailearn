import type { Topic } from "@/types/module";

export const machineLearningTopics: Topic[] = [
  {
    slug: "linear-regression",
    title: "Linear Regression",
    order: 1,
    relatedDemoSlug: "linear-regression",
    sections: [
      {
        type: "explanation",
        title: "What is Linear Regression?",
        content: `Linear Regression is one of the simplest and most widely used machine learning algorithms. At its core, it finds a **straight line** that best fits your data, so you can make predictions.

Imagine you're a real estate agent trying to predict house prices. You notice that bigger houses tend to cost more. Linear Regression draws the best possible straight line through all the data points (house sizes vs. prices), and then uses that line to predict the price of a new house based on its size.

**The key idea:**
- You have **input data** (features) like house size, number of bedrooms, etc.
- You have **output data** (target) like the price
- The model learns the relationship: **Price = slope x Size + intercept**

**Breaking it down:**
- **Slope** — How much the price changes for each additional square foot. A steep slope means size has a big impact on price.
- **Intercept** — The base price when size is zero (a theoretical starting point).
- **Best fit line** — The line that minimizes the total error (the distance between actual prices and predicted prices).

The algorithm finds the slope and intercept that make the line as close as possible to all the data points. This "closeness" is measured using **Mean Squared Error (MSE)** — the average of the squared differences between actual and predicted values.`,
      },
      {
        type: "daily-example",
        title: "Predicting Pizza Delivery Time",
        content: `Let's say you order pizza frequently and you start noticing a pattern:

- When the pizza shop is **2 km** away, delivery takes about **15 minutes**
- When it's **5 km** away, it takes about **25 minutes**
- When it's **8 km** away, it takes about **35 minutes**

Your brain is already doing Linear Regression! You intuitively know that:
- **Every additional km adds roughly 3-4 minutes** (that's the slope)
- **There's a base preparation time of about 8-10 minutes** (that's the intercept)

So the "model" your brain built is:

**Delivery Time = 3.3 x Distance + 8.4 minutes**

Now if your friend orders from a shop **6 km** away, you can predict:
- Delivery Time = 3.3 x 6 + 8.4 = **28.2 minutes**

That's exactly what Linear Regression does — it finds the mathematical relationship between input (distance) and output (time), then uses it to predict new values!`,
      },
      {
        type: "diagram",
        title: "How Linear Regression Works",
        content: "The process of fitting a line to data points",
        metadata: {
          mermaidCode: `graph TD
    A["1. Collect Data Points<br/>(Size, Price) pairs"] --> B["2. Plot on a Graph<br/>X = Size, Y = Price"]
    B --> C["3. Find Best Fit Line<br/>Minimize errors"]
    C --> D["4. Calculate Slope & Intercept<br/>y = mx + b"]
    D --> E["5. Make Predictions<br/>Plug in new X values"]
    E --> F["6. Evaluate Accuracy<br/>Calculate MSE & R-squared"]
    F -->|"Poor accuracy"| G["Adjust Features<br/>Add more variables"]
    G --> C
    F -->|"Good accuracy"| H["Deploy Model<br/>Ready for predictions!"]
    style A fill:#f0fdf4,stroke:#22c55e
    style C fill:#eff6ff,stroke:#3b82f6
    style D fill:#fefce8,stroke:#eab308
    style F fill:#fdf4ff,stroke:#a855f7
    style H fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Linear Regression iteratively finds the best line through your data to minimize prediction errors",
        },
      },
      {
        type: "code-example",
        title: "Predicting House Prices with Python",
        content:
          "Here's a complete example using scikit-learn to build a Linear Regression model that predicts house prices based on size:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import mean_squared_error, r2_score\n\n# House sizes (sq ft) and prices ($1000s)\nsizes = np.array([850, 1200, 1500, 1800, 2100, 2400, 2800, 3200, 3500, 4000]).reshape(-1, 1)\nprices = np.array([150, 200, 250, 280, 320, 370, 420, 480, 520, 600])\n\n# Split data: 80% train, 20% test\nX_train, X_test, y_train, y_test = train_test_split(sizes, prices, test_size=0.2, random_state=42)\n\n# Create and train the model\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\n\n# The model learned these parameters\nprint(f\"Slope (per sq ft): ${model.coef_[0]:.2f}K\")\nprint(f\"Intercept (base price): ${model.intercept_:.2f}K\")\n\n# Make predictions on test data\ny_pred = model.predict(X_test)\n\n# Evaluate the model\nmse = mean_squared_error(y_test, y_pred)\nr2 = r2_score(y_test, y_pred)\nprint(f\"\\nMean Squared Error: {mse:.2f}\")\nprint(f\"R-squared Score: {r2:.4f}\")\nprint(f\"(R-squared of 1.0 = perfect predictions)\")\n\n# Predict price of a 2000 sq ft house\nnew_house = np.array([[2000]])\npredicted_price = model.predict(new_house)\nprint(f\"\\nPredicted price for 2000 sq ft: ${predicted_price[0]:.0f}K\")",
          filename: "linear_regression_houses.py",
        },
      },
      {
        type: "exercise",
        title: "Predict Car Prices",
        content: "Build your own Linear Regression model",
        metadata: {
          prompt:
            "Given a dataset of car mileage (in thousands of miles) and their resale prices (in thousands of dollars), build a Linear Regression model to predict the price of a car with 60,000 miles. Also calculate the R-squared score to evaluate your model.",
          hints: [
            "Mileage data: [10, 25, 40, 55, 70, 85, 100, 120] (in thousands)",
            "Price data: [28, 24, 20, 17, 14, 11, 8, 5] (in thousands of dollars)",
            "Remember to reshape mileage data: np.array(mileage).reshape(-1, 1)",
            "Expect a negative slope since higher mileage = lower price",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import r2_score\n\nmileage = np.array([10, 25, 40, 55, 70, 85, 100, 120]).reshape(-1, 1)\nprices = np.array([28, 24, 20, 17, 14, 11, 8, 5])\n\nmodel = LinearRegression()\nmodel.fit(mileage, prices)\n\nprint(f\"Slope: {model.coef_[0]:.3f} (price drop per 1K miles)\")\nprint(f\"Intercept: {model.intercept_:.2f}K (price at 0 miles)\")\n\n# Predict price at 60,000 miles\npredicted = model.predict(np.array([[60]]))\nprint(f\"\\nPredicted price at 60K miles: ${predicted[0]:.1f}K\")\n\n# Evaluate\nr2 = r2_score(prices, model.predict(mileage))\nprint(f\"R-squared: {r2:.4f}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Linear Regression at Zillow",
        content: `**Zillow** uses Linear Regression as a foundation for their famous **Zestimate** — an estimated market value for homes across the United States.

**How it works in practice:**
- Zillow collects data on millions of home sales: square footage, lot size, number of bedrooms, bathrooms, location, school district ratings, and more
- Linear Regression (and its advanced variants) models the relationship between these features and the actual sale price
- The model learns that, for example, an extra bathroom in a specific neighborhood adds approximately $15,000 to the home value

**Scale of impact:**
- Zestimate covers 100+ million homes in the U.S.
- It updates in near real-time as new sales data comes in
- Zillow's median error rate is about 2-3%, meaning for a $500,000 home, the estimate is typically within $10,000-$15,000

**Key takeaway:** While Zillow's actual model is much more complex (using ensemble methods and neural networks), the core principle is the same Linear Regression you just learned — finding the relationship between features and price. They just use more features and more data!`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "ml-linreg-q1",
          question:
            "In the equation y = mx + b for Linear Regression, what does 'm' (the slope) represent?",
          options: [
            { id: "a", text: "The starting value of y when x is zero" },
            {
              id: "b",
              text: "How much y changes for each one-unit increase in x",
            },
            { id: "c", text: "The total number of data points" },
            { id: "d", text: "The error in the prediction" },
          ],
          correctOptionId: "b",
          explanation:
            "The slope (m) tells you the rate of change — how much the output (y) changes for each one-unit increase in the input (x). For example, if predicting house prices from size, a slope of 0.15 means each additional square foot adds $150 to the price.",
        },
        {
          id: "ml-linreg-q2",
          question: "What does Mean Squared Error (MSE) measure?",
          options: [
            { id: "a", text: "The slope of the regression line" },
            {
              id: "b",
              text: "The average of the squared differences between actual and predicted values",
            },
            { id: "c", text: "The number of features in the dataset" },
            {
              id: "d",
              text: "The percentage of correct predictions",
            },
          ],
          correctOptionId: "b",
          explanation:
            "MSE calculates the average of (actual - predicted) squared for all data points. Squaring ensures all errors are positive and penalizes large errors more heavily. A lower MSE means better predictions.",
        },
        {
          id: "ml-linreg-q3",
          question:
            "Which assumption must hold for Linear Regression to work well?",
          options: [
            {
              id: "a",
              text: "The data must have exactly 100 data points",
            },
            {
              id: "b",
              text: "There must be a roughly linear (straight-line) relationship between input and output",
            },
            {
              id: "c",
              text: "All input values must be positive numbers",
            },
            {
              id: "d",
              text: "The output variable must be a category (like yes/no)",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Linear Regression assumes a linear relationship between features and target. If the true relationship is curved (e.g., exponential growth), a straight line will be a poor fit. In such cases, you'd need polynomial regression or other non-linear models.",
        },
      ],
    },
  },
  {
    slug: "logistic-regression",
    title: "Logistic Regression",
    order: 2,
    sections: [
      {
        type: "explanation",
        title: "What is Logistic Regression?",
        content: `Despite its name, Logistic Regression is actually a **classification** algorithm, not a regression one. It's used to predict **yes or no** outcomes — binary decisions.

While Linear Regression predicts a continuous number (like a price), Logistic Regression predicts a **probability** between 0 and 1, then classifies the result:
- If probability > 0.5 -> **Yes** (class 1)
- If probability <= 0.5 -> **No** (class 0)

**The secret sauce: The Sigmoid Function**

Logistic Regression uses a special S-shaped curve called the **sigmoid function** to squish any number into a value between 0 and 1:
- Very negative inputs -> probability near 0 (strong "No")
- Very positive inputs -> probability near 1 (strong "Yes")
- Input of 0 -> probability of exactly 0.5 (unsure, right at the boundary)

**How it learns:**
1. It starts with a linear equation (just like Linear Regression): z = w1*x1 + w2*x2 + ... + b
2. It passes the result through the sigmoid function to get a probability
3. It adjusts the weights (w1, w2, ...) to make correct predictions more confident and wrong predictions less confident

**Common uses:**
- Spam detection (spam or not spam?)
- Disease diagnosis (positive or negative?)
- Credit approval (approve or deny?)
- Customer churn (will they leave or stay?)`,
      },
      {
        type: "daily-example",
        title: "Spam Email Detection",
        content: `Every time you check your inbox, Logistic Regression is likely working behind the scenes to filter out spam. Here's how your email provider thinks:

**Features the model looks at:**
- Does the email contain words like "FREE", "WINNER", "CLICK NOW"? (suspicious = +points)
- Is the sender in your contacts? (trusted = -points)
- Does it have many exclamation marks!!!! (spammy = +points)
- Was it sent at 3 AM from an unknown country? (suspicious = +points)
- Does it contain a normal reply thread? (legitimate = -points)

**The model calculates:**
- Email A: "FREE iPhone!!! Click NOW to CLAIM your PRIZE!!!!" -> Score: +8.5 -> Sigmoid(8.5) = 0.9998 -> **99.98% spam** -> Junk folder
- Email B: "Hey, are we still on for lunch tomorrow?" -> Score: -6.2 -> Sigmoid(-6.2) = 0.002 -> **0.2% spam** -> Inbox
- Email C: "Your order has shipped. Track here." -> Score: -1.5 -> Sigmoid(-1.5) = 0.18 -> **18% spam** -> Inbox

The beauty of Logistic Regression is that it doesn't just say "spam" or "not spam" — it gives you a **confidence level**. This is why sometimes a legitimate email ends up in spam (the model was, say, 60% confident it was spam — a close call).`,
      },
      {
        type: "diagram",
        title: "The Sigmoid Function & Classification",
        content: "How Logistic Regression transforms scores into probabilities",
        metadata: {
          mermaidCode: `graph TD
    A["Input Features<br/>(word count, sender, links...)"] --> B["Linear Calculation<br/>z = w1*x1 + w2*x2 + b"]
    B --> C["Sigmoid Function<br/>Squish z into 0-1 range"]
    C --> D{"Probability > 0.5?"}
    D -->|"Yes (e.g., 0.92)"| E["Class 1: SPAM<br/>Move to junk folder"]
    D -->|"No (e.g., 0.15)"| F["Class 0: NOT SPAM<br/>Keep in inbox"]
    C --> G["Confidence Level<br/>0.92 = 92% sure it's spam<br/>0.15 = 85% sure it's legit"]
    style A fill:#f0fdf4,stroke:#22c55e
    style C fill:#eff6ff,stroke:#3b82f6
    style D fill:#fefce8,stroke:#eab308
    style E fill:#fef2f2,stroke:#ef4444
    style F fill:#f0fdf4,stroke:#22c55e
    style G fill:#fdf4ff,stroke:#a855f7`,
          caption:
            "The sigmoid function converts raw scores into probabilities, enabling confident yes/no classification",
        },
      },
      {
        type: "code-example",
        title: "Email Spam Classifier with Python",
        content:
          "Let's build a simple spam detector using Logistic Regression. We'll use email features like word count, number of links, and presence of suspicious words:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score, classification_report\n\n# Features: [num_suspicious_words, num_links, num_exclamations, is_known_sender]\n# Label: 0 = not spam, 1 = spam\nX = np.array([\n    [5, 3, 8, 0],   # spam\n    [0, 1, 0, 1],   # not spam\n    [7, 5, 12, 0],  # spam\n    [1, 0, 1, 1],   # not spam\n    [6, 4, 10, 0],  # spam\n    [0, 0, 0, 1],   # not spam\n    [8, 6, 15, 0],  # spam\n    [1, 1, 0, 1],   # not spam\n    [4, 2, 6, 0],   # spam\n    [0, 1, 1, 1],   # not spam\n    [9, 7, 20, 0],  # spam\n    [2, 0, 0, 1],   # not spam\n])\ny = np.array([1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0])\n\n# Split data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\n\n# Train Logistic Regression\nmodel = LogisticRegression()\nmodel.fit(X_train, y_train)\n\n# Predict on test data\ny_pred = model.predict(X_test)\ny_prob = model.predict_proba(X_test)\n\n# Results\nprint(\"Accuracy:\", accuracy_score(y_test, y_pred))\nprint(\"\\nDetailed Report:\")\nprint(classification_report(y_test, y_pred, target_names=[\"Not Spam\", \"Spam\"]))\n\n# Classify a new email\nnew_email = np.array([[3, 2, 5, 0]])  # somewhat suspicious\nprob = model.predict_proba(new_email)\nprint(f\"\\nNew email spam probability: {prob[0][1]:.1%}\")\nprint(f\"Classification: {'SPAM' if model.predict(new_email)[0] == 1 else 'NOT SPAM'}\")",
          filename: "spam_classifier.py",
        },
      },
      {
        type: "exercise",
        title: "Predict Loan Approval",
        content: "Build a Logistic Regression classifier",
        metadata: {
          prompt:
            "Build a Logistic Regression model to predict whether a loan application will be approved or denied. Use features like annual income (in $1000s), credit score (300-850), and debt-to-income ratio (0-1). Predict whether a person with $65K income, 720 credit score, and 0.3 debt ratio would be approved.",
          hints: [
            "Create training data with at least 10 examples of approved and denied loans",
            "High income + high credit score + low debt ratio = likely approved",
            "Use model.predict_proba() to see the confidence level",
            "A credit score above 700 and debt ratio below 0.4 are generally favorable",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.linear_model import LogisticRegression\n\n# Features: [income_k, credit_score, debt_ratio]\nX = np.array([\n    [80, 750, 0.2],  [30, 580, 0.7],  [95, 800, 0.1],\n    [25, 550, 0.8],  [70, 720, 0.3],  [35, 600, 0.6],\n    [110, 780, 0.15], [28, 520, 0.75], [60, 680, 0.35],\n    [45, 640, 0.5],  [90, 760, 0.25], [32, 570, 0.65]\n])\ny = np.array([1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0])  # 1=approved\n\nmodel = LogisticRegression()\nmodel.fit(X, y)\n\n# Predict for new applicant\napplicant = np.array([[65, 720, 0.3]])\nprob = model.predict_proba(applicant)\nprint(f\"Approval probability: {prob[0][1]:.1%}\")\nprint(f\"Decision: {'APPROVED' if model.predict(applicant)[0] == 1 else 'DENIED'}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Credit Card Fraud Detection",
        content: `**Visa and Mastercard** process billions of transactions daily, and Logistic Regression is a key tool in their fraud detection arsenal.

**How it works:**
- Every time you swipe your card, dozens of features are extracted in milliseconds: transaction amount, location, time of day, merchant category, distance from last transaction, and more
- A Logistic Regression model (among others) calculates the probability that this transaction is fraudulent
- If the probability exceeds a threshold (e.g., 0.7), the transaction is flagged or blocked

**Why Logistic Regression for fraud detection?**
- **Speed** — It can score a transaction in under 1 millisecond (critical for real-time processing)
- **Interpretability** — Regulators require banks to explain WHY a transaction was flagged. Logistic Regression's weights directly show which factors contributed
- **Calibrated probabilities** — The output probability is meaningful. 0.95 really means "95% chance of fraud"

**Real-world impact:**
- Visa's AI systems analyze 500+ million transactions per day
- They prevent approximately $25 billion in fraud annually
- False positive rate has been reduced from 1 in 20 legitimate transactions being flagged to about 1 in 100

The same simple algorithm you just coded is saving billions of dollars and protecting millions of consumers every day.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "ml-logreg-q1",
          question:
            "What is the primary purpose of the sigmoid function in Logistic Regression?",
          options: [
            { id: "a", text: "To calculate the slope of a line" },
            {
              id: "b",
              text: "To convert any real number into a probability between 0 and 1",
            },
            { id: "c", text: "To increase the speed of training" },
            { id: "d", text: "To reduce the number of features" },
          ],
          correctOptionId: "b",
          explanation:
            "The sigmoid function takes any real-valued number and squashes it into the range [0, 1], making it interpretable as a probability. This is what enables Logistic Regression to do classification: values above 0.5 are classified as one class, values below as the other.",
        },
        {
          id: "ml-logreg-q2",
          question:
            "Why is Logistic Regression called 'regression' even though it's used for classification?",
          options: [
            { id: "a", text: "Because it always gives wrong predictions" },
            {
              id: "b",
              text: "Because it uses a linear regression equation internally before applying the sigmoid function",
            },
            {
              id: "c",
              text: "Because it can only handle continuous numbers",
            },
            {
              id: "d",
              text: "Because it was misnamed and should be called Logistic Classification",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Logistic Regression first computes a linear combination of inputs (z = w1*x1 + w2*x2 + b), just like Linear Regression. It then passes this through the sigmoid function to produce a probability for classification. The 'regression' part refers to this internal linear step.",
        },
        {
          id: "ml-logreg-q3",
          question:
            "A Logistic Regression model outputs 0.85 for an email. What does this mean?",
          options: [
            { id: "a", text: "The email is 85 characters long" },
            {
              id: "b",
              text: "The model is 85% confident the email belongs to the positive class (e.g., spam)",
            },
            {
              id: "c",
              text: "The email has 85 suspicious words",
            },
            {
              id: "d",
              text: "The model needs 85% more data to make a decision",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Logistic Regression outputs a probability. A value of 0.85 means the model is 85% confident this email belongs to class 1 (e.g., spam). Since 0.85 > 0.5, the model would classify it as spam. The higher the probability, the more confident the model is.",
        },
      ],
    },
  },
  {
    slug: "decision-trees",
    title: "Decision Trees",
    order: 3,
    relatedDemoSlug: "decision-tree",
    sections: [
      {
        type: "explanation",
        title: "What are Decision Trees?",
        content: `A Decision Tree is a machine learning algorithm that makes predictions by asking a series of **yes/no questions** about the data — just like a flowchart.

Imagine you're playing the game "20 Questions." You ask things like:
- "Is it alive?" -> Yes
- "Is it bigger than a cat?" -> No
- "Does it have fur?" -> Yes
- "Is it a hamster?" -> Yes!

A Decision Tree works the exact same way. It learns the **best questions to ask** and **in what order** to classify data accurately.

**Key concepts:**

- **Root Node** — The very first question (the most important one that splits the data best)
- **Internal Nodes** — Follow-up questions that further divide the data
- **Branches** — The paths you take based on yes/no answers
- **Leaf Nodes** — The final predictions (the answers at the bottom)

**How does it decide which question to ask first?**

The algorithm uses a measure called **Information Gain** (or **Gini Impurity**) to find the question that best separates the data. The question that creates the most "pure" groups (where most items in each group are the same class) goes first.

**Pros:**
- Easy to understand and visualize (it's literally a flowchart!)
- Can handle both numbers and categories
- No need to scale or normalize data

**Cons:**
- Can easily **overfit** (memorize the training data instead of learning general patterns)
- Small changes in data can create completely different trees
- Single trees are often not accurate enough for complex problems`,
      },
      {
        type: "daily-example",
        title: "Choosing What to Wear Based on Weather",
        content: `Every morning, your brain runs a Decision Tree to decide what to wear:

**Question 1: Is it raining?**
- **Yes** -> Take an umbrella and wear a raincoat
  - **Question 2a: Is it cold (below 50F)?**
    - **Yes** -> Wear a warm raincoat with layers underneath
    - **No** -> Light rain jacket is fine
- **No** -> No rain gear needed
  - **Question 2b: Is it above 80F?**
    - **Yes** -> Wear shorts and a t-shirt
      - **Question 3: Is it sunny?**
        - **Yes** -> Add sunglasses and sunscreen
        - **No** -> Just the t-shirt outfit
    - **No** -> Is it below 50F?
      - **Yes** -> Wear a warm coat and layers
      - **No** -> A light sweater or jacket

Notice how each question **splits your options** into smaller groups until you reach a final decision. That's exactly what a Decision Tree algorithm does with data!

The beauty is that this decision process is **completely transparent** — you can explain exactly WHY you chose that outfit. This is called **interpretability**, and it's one of the biggest advantages of Decision Trees in machine learning.`,
      },
      {
        type: "diagram",
        title: "A Decision Tree in Action",
        content: "A decision tree for classifying whether to play outdoor sports",
        metadata: {
          mermaidCode: `graph TD
    A{"Weather Outlook?"} -->|Sunny| B{"Humidity > 70%?"}
    A -->|Overcast| C["Play Sports!<br/>Always good"]
    A -->|Rainy| D{"Windy?"}
    B -->|Yes| E["Stay Inside<br/>Too humid"]
    B -->|No| F["Play Sports!<br/>Nice and dry"]
    D -->|Yes| G["Stay Inside<br/>Too windy + wet"]
    D -->|No| H["Play Sports!<br/>Light rain is OK"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#fefce8,stroke:#eab308
    style C fill:#f0fdf4,stroke:#22c55e
    style D fill:#fefce8,stroke:#eab308
    style E fill:#fef2f2,stroke:#ef4444
    style F fill:#f0fdf4,stroke:#22c55e
    style G fill:#fef2f2,stroke:#ef4444
    style H fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Each internal node asks a question, branches represent answers, and leaf nodes give the final decision",
        },
      },
      {
        type: "code-example",
        title: "Building a Decision Tree Classifier",
        content:
          "Let's build a Decision Tree that predicts whether someone will buy a product based on their age, income, and browsing history:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier, export_text\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\n# Features: [age, income_k, pages_viewed, time_on_site_min]\n# Label: 0 = didn't buy, 1 = bought\nX = np.array([\n    [25, 35, 8, 15],   [45, 80, 3, 5],    [35, 55, 12, 25],\n    [22, 25, 2, 3],    [50, 90, 6, 10],   [30, 45, 15, 30],\n    [28, 40, 10, 20],  [55, 95, 4, 8],    [40, 65, 9, 18],\n    [23, 30, 1, 2],    [48, 85, 7, 12],   [33, 50, 14, 28],\n    [26, 38, 11, 22],  [60, 100, 5, 9],   [38, 60, 13, 26],\n    [21, 22, 3, 4],\n])\ny = np.array([1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0])\n\n# Split and train\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\n\n# Create Decision Tree (limit depth to prevent overfitting)\ntree = DecisionTreeClassifier(max_depth=3, random_state=42)\ntree.fit(X_train, y_train)\n\n# See the tree's decision rules!\nfeature_names = [\"age\", \"income_k\", \"pages_viewed\", \"time_on_site\"]\nprint(\"Decision Tree Rules:\")\nprint(export_text(tree, feature_names=feature_names))\n\n# Evaluate\ny_pred = tree.predict(X_test)\nprint(f\"\\nAccuracy: {accuracy_score(y_test, y_pred):.1%}\")\n\n# Feature importance - which features matter most?\nfor name, importance in zip(feature_names, tree.feature_importances_):\n    print(f\"  {name}: {importance:.1%}\")\n\n# Predict for a new visitor\nnew_visitor = np.array([[29, 42, 11, 20]])\nprint(f\"\\nNew visitor prediction: {'Will Buy' if tree.predict(new_visitor)[0] == 1 else 'Won\\'t Buy'}\")",
          filename: "decision_tree_classifier.py",
        },
      },
      {
        type: "exercise",
        title: "Classify Animals",
        content: "Build a Decision Tree to classify animals",
        metadata: {
          prompt:
            "Create a Decision Tree that classifies animals into categories (mammal, bird, fish) based on features: has_fur (0/1), has_feathers (0/1), can_fly (0/1), lives_in_water (0/1), has_legs (0/1). Create at least 12 training examples, then predict what category an animal with fur, no feathers, can't fly, doesn't live in water, and has legs would be.",
          hints: [
            "Mammals: fur=1, feathers=0, can_fly=0, water=0, legs=1 (e.g., dog, cat)",
            "Birds: fur=0, feathers=1, can_fly=1, water=0, legs=1 (e.g., eagle, sparrow)",
            "Fish: fur=0, feathers=0, can_fly=0, water=1, legs=0 (e.g., salmon, trout)",
            "Use LabelEncoder or just use numbers: 0=mammal, 1=bird, 2=fish",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n\n# Features: [has_fur, has_feathers, can_fly, lives_in_water, has_legs]\nX = np.array([\n    [1, 0, 0, 0, 1],  # dog - mammal\n    [1, 0, 0, 0, 1],  # cat - mammal\n    [1, 0, 0, 0, 1],  # bear - mammal\n    [1, 0, 0, 0, 1],  # rabbit - mammal\n    [0, 1, 1, 0, 1],  # eagle - bird\n    [0, 1, 1, 0, 1],  # sparrow - bird\n    [0, 1, 0, 0, 1],  # penguin - bird\n    [0, 1, 1, 0, 1],  # parrot - bird\n    [0, 0, 0, 1, 0],  # salmon - fish\n    [0, 0, 0, 1, 0],  # trout - fish\n    [0, 0, 0, 1, 0],  # tuna - fish\n    [0, 0, 0, 1, 0],  # cod - fish\n])\ny = np.array([0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2])  # 0=mammal, 1=bird, 2=fish\n\ntree = DecisionTreeClassifier(max_depth=3, random_state=42)\ntree.fit(X, y)\n\nfeatures = [\"has_fur\", \"has_feathers\", \"can_fly\", \"lives_in_water\", \"has_legs\"]\nprint(\"Decision Rules:\")\nprint(export_text(tree, feature_names=features))\n\n# Predict: fur, no feathers, can't fly, land, has legs\nanimal = np.array([[1, 0, 0, 0, 1]])\nlabels = [\"Mammal\", \"Bird\", \"Fish\"]\nprint(f\"\\nPrediction: {labels[tree.predict(animal)[0]]}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Decision Trees in Medical Diagnosis",
        content: `**Hospitals and healthcare systems** use Decision Trees extensively for medical diagnosis because of one critical feature: **explainability**.

**Why Decision Trees in healthcare?**
- Doctors need to understand and explain WHY a diagnosis was made
- Regulatory bodies (like the FDA) require interpretable models for medical devices
- Decision Trees produce rules that match how doctors already think: "If symptom A AND test result B, then likely condition C"

**Real-world example: Emergency Room Triage**
A Decision Tree for chest pain assessment might ask:
1. Is the patient over 50? -> If yes, higher risk
2. Is there radiating pain to the left arm? -> If yes, cardiac concern
3. Are troponin levels elevated? -> If yes, likely heart attack
4. Is there a history of heart disease? -> Further increases risk

**Applications:**
- **Early cancer detection** — Decision Trees help identify high-risk patients based on genetic markers, age, and lifestyle factors
- **Drug interaction warnings** — Trees map out which drug combinations are dangerous based on patient conditions
- **Mental health screening** — Structured questionnaires follow a Decision Tree pattern to assess conditions like depression or anxiety

**Key advantage:** When a Decision Tree says "high risk of heart disease," a doctor can trace the exact path of questions that led to that conclusion. This transparency builds trust between AI systems and medical professionals.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "ml-dtree-q1",
          question:
            "What determines which question a Decision Tree asks FIRST (at the root node)?",
          options: [
            { id: "a", text: "The question is chosen randomly" },
            {
              id: "b",
              text: "The feature that provides the highest Information Gain (best data separation)",
            },
            { id: "c", text: "The first column in the dataset" },
            {
              id: "d",
              text: "The feature with the largest numbers",
            },
          ],
          correctOptionId: "b",
          explanation:
            "The root node uses the feature with the highest Information Gain — meaning the question that best separates the data into pure groups. For example, if classifying animals, 'Does it have feathers?' might perfectly separate birds from non-birds, making it the best first question.",
        },
        {
          id: "ml-dtree-q2",
          question:
            "What is 'overfitting' in the context of Decision Trees?",
          options: [
            {
              id: "a",
              text: "The tree is too small to make any predictions",
            },
            {
              id: "b",
              text: "The tree memorizes the training data perfectly but performs poorly on new, unseen data",
            },
            {
              id: "c",
              text: "The tree uses too few features",
            },
            {
              id: "d",
              text: "The tree makes the same prediction for every input",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Overfitting happens when a Decision Tree grows too deep and creates very specific rules that only work for the training data. For example, a tree might learn 'if age=32 and income=47.5K, then buys' — too specific to generalize. Setting max_depth prevents this.",
        },
        {
          id: "ml-dtree-q3",
          question:
            "What is the biggest advantage of Decision Trees over other ML algorithms?",
          options: [
            {
              id: "a",
              text: "They always give the most accurate predictions",
            },
            {
              id: "b",
              text: "They are easy to interpret and visualize — you can explain the decision logic",
            },
            {
              id: "c",
              text: "They don't need any training data",
            },
            {
              id: "d",
              text: "They work only with numerical data",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Decision Trees are one of the most interpretable ML models. You can literally draw the tree and trace the path from root to leaf to understand exactly why a prediction was made. This is crucial in fields like healthcare and finance where explainability is required by law.",
        },
      ],
    },
  },
  {
    slug: "random-forests",
    title: "Random Forests",
    order: 4,
    sections: [
      {
        type: "explanation",
        title: "What are Random Forests?",
        content: `Imagine you have a really hard math problem. Would you rather ask ONE friend for the answer, or ask 100 friends and go with the answer most of them agree on? Obviously, the crowd is usually smarter! That's exactly what Random Forests do.

A Random Forest is a collection of many Decision Trees that work together to make better predictions. It's like having a **committee of experts** instead of relying on a single one.

**Here's how it works (explained for a 15-year-old):**

1. **Create many trees** — Instead of building one Decision Tree, build 100 (or more)
2. **Each tree is different** — Each tree only sees a random sample of the data AND a random subset of features. It's like giving each friend a different piece of the puzzle
3. **Everyone votes** — Each tree makes its own prediction, and the final answer is whatever MOST trees agree on (for classification) or the average of all predictions (for regression)

**Why does this work?**

Think of it like this: if you ask one person to guess your age, they might be way off. But if you ask 100 people and average their guesses, the result is usually very close. Individual errors cancel each other out!

**The "Random" part:**
- **Random data sampling** — Each tree trains on a random subset of the data (called "bagging" or bootstrap aggregating)
- **Random feature selection** — At each split, the tree only considers a random subset of features

This randomness makes each tree slightly different, which means they make different types of errors. When you combine them, the errors average out and you get a much better prediction!

**Why Random Forests are awesome:**
- Much more accurate than a single Decision Tree
- Resistant to overfitting (the crowd wisdom prevents memorization)
- Can handle messy, real-world data
- Tell you which features are most important`,
      },
      {
        type: "daily-example",
        title: "Loan Approval: Multiple Bank Officers Voting",
        content: `Imagine you're applying for a loan, and instead of one loan officer deciding your fate, the bank has **10 loan officers** independently review your application.

**Officer 1** focuses mainly on your credit score and income:
- "Credit score is 720, income is good... I vote **APPROVE**"

**Officer 2** pays more attention to debt history and employment length:
- "Has some old debt, but steady employment for 5 years... I vote **APPROVE**"

**Officer 3** is very conservative and looks at savings and debt-to-income ratio:
- "Savings are low, debt ratio is borderline... I vote **DENY**"

**Officers 4-10** each weigh different factors differently and cast their votes...

**Final Tally:**
- APPROVE: 7 officers
- DENY: 3 officers
- **Result: APPROVED** (majority wins!)

This is exactly how a Random Forest works:
- Each "officer" is a Decision Tree
- Each one looks at slightly different aspects of your data
- The final prediction is based on **majority voting**
- Even though Officer 3 would have denied you, the collective wisdom of all officers gives a better, more balanced decision

The bank is more confident in this group decision than any single officer's opinion. That's the power of ensemble learning!`,
      },
      {
        type: "diagram",
        title: "How Random Forest Makes Predictions",
        content: "Multiple trees vote to produce a final prediction",
        metadata: {
          mermaidCode: `graph TD
    A["Input Data<br/>(loan application)"] --> B["Tree 1<br/>Random subset of data"]
    A --> C["Tree 2<br/>Different random subset"]
    A --> D["Tree 3<br/>Another random subset"]
    A --> E["...<br/>Tree N"]
    B --> F["Vote: APPROVE"]
    C --> G["Vote: APPROVE"]
    D --> H["Vote: DENY"]
    E --> I["Vote: APPROVE"]
    F --> J{"Majority Vote<br/>Counter"}
    G --> J
    H --> J
    I --> J
    J --> K["Final: APPROVED<br/>(3 out of 4 agreed)"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#f0fdf4,stroke:#22c55e
    style C fill:#fefce8,stroke:#eab308
    style D fill:#fef2f2,stroke:#ef4444
    style E fill:#fdf4ff,stroke:#a855f7
    style J fill:#eff6ff,stroke:#3b82f6
    style K fill:#f0fdf4,stroke:#22c55e`,
          caption:
            "Each tree in the forest votes independently, and the majority vote becomes the final prediction",
        },
      },
      {
        type: "code-example",
        title: "Random Forest in Python + JS Demo Concept",
        content:
          "Here's a complete Random Forest example, plus a small JavaScript concept showing how ensemble voting works:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score, classification_report\n\n# Customer features: [age, income_k, monthly_charges, tenure_months, num_complaints]\n# Label: 0 = stays, 1 = churns\nX = np.array([\n    [25, 35, 70, 12, 0],  [45, 80, 90, 48, 1],  [35, 55, 85, 6, 3],\n    [50, 90, 100, 60, 0], [22, 25, 50, 3, 4],   [40, 70, 80, 36, 0],\n    [30, 45, 75, 24, 2],  [55, 95, 110, 72, 0], [28, 30, 60, 2, 5],\n    [48, 85, 95, 55, 1],  [33, 50, 65, 8, 3],   [42, 75, 88, 40, 0],\n    [26, 28, 55, 1, 4],   [52, 88, 105, 65, 0], [38, 60, 78, 18, 2],\n    [60, 100, 120, 80, 0], [24, 32, 58, 4, 5],  [44, 72, 82, 30, 1],\n])\ny = np.array([0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0])\n\n# Split data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\n\n# Random Forest with 100 trees\nrf = RandomForestClassifier(n_estimators=100, max_depth=4, random_state=42)\nrf.fit(X_train, y_train)\n\n# Evaluate\ny_pred = rf.predict(X_test)\nprint(f\"Random Forest Accuracy: {accuracy_score(y_test, y_pred):.1%}\")\nprint(\"\\nClassification Report:\")\nprint(classification_report(y_test, y_pred, target_names=[\"Stays\", \"Churns\"]))\n\n# Feature importance - what matters most?\nfeatures = [\"age\", \"income\", \"monthly_charges\", \"tenure\", \"complaints\"]\nprint(\"\\nFeature Importance (what drives churn?):\")\nfor name, imp in sorted(zip(features, rf.feature_importances_), key=lambda x: -x[1]):\n    bar = \"#\" * int(imp * 40)\n    print(f\"  {name:18s} {imp:.1%} {bar}\")\n\n# Compare: Single Tree vs Random Forest\nfrom sklearn.tree import DecisionTreeClassifier\nsingle_tree = DecisionTreeClassifier(max_depth=4, random_state=42)\nsingle_tree.fit(X_train, y_train)\nprint(f\"\\nSingle Tree Accuracy:  {accuracy_score(y_test, single_tree.predict(X_test)):.1%}\")\nprint(f\"Random Forest Accuracy: {accuracy_score(y_test, y_pred):.1%}\")\nprint(\"Random Forest is usually better because it combines many trees!\")\n\n# --- JavaScript Demo Concept ---\n# In a browser, you could visualize the voting with something like:\n# \n# // Each tree's vote for a customer\n# const treeVotes = [1, 0, 1, 1, 0, 1, 0, 1, 1, 1];  // 1=churn, 0=stay\n# const churnVotes = treeVotes.filter(v => v === 1).length;\n# const stayVotes = treeVotes.filter(v => v === 0).length;\n# const prediction = churnVotes > stayVotes ? 'CHURN' : 'STAY';\n# console.log(`Votes: ${churnVotes} churn, ${stayVotes} stay => ${prediction}`);",
          filename: "random_forest_churn.py",
        },
      },
      {
        type: "exercise",
        title: "Predict Customer Churn",
        content: "Build a Random Forest to predict which customers will leave",
        metadata: {
          prompt:
            "Build a Random Forest model to predict customer churn. Use features: contract_length_months, monthly_bill, customer_service_calls, data_usage_gb, and satisfaction_score (1-10). Compare the accuracy of a single Decision Tree vs. a Random Forest with 50 trees. Also display which features are most important for predicting churn.",
          hints: [
            "Create at least 16 samples with a mix of churning and staying customers",
            "Customers with low satisfaction, high bills, and many service calls tend to churn",
            "Use n_estimators=50 for the Random Forest",
            "Use feature_importances_ to see which features matter most",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\n# Features: [contract_months, monthly_bill, service_calls, data_gb, satisfaction]\nX = np.array([\n    [24, 50, 0, 5, 9], [1, 90, 5, 2, 3], [12, 70, 1, 8, 7],\n    [1, 85, 4, 1, 2],  [24, 60, 0, 10, 8], [3, 95, 6, 3, 2],\n    [12, 55, 1, 7, 8], [2, 80, 3, 2, 4],  [24, 65, 0, 9, 9],\n    [1, 88, 5, 1, 3],  [6, 75, 2, 6, 6], [1, 92, 4, 2, 2],\n    [24, 45, 0, 8, 9], [3, 82, 3, 3, 3], [12, 58, 1, 7, 7],\n    [2, 91, 5, 1, 2],\n])\ny = np.array([0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1])\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)\n\n# Single tree\ntree = DecisionTreeClassifier(max_depth=3, random_state=42)\ntree.fit(X_train, y_train)\n\n# Random forest\nforest = RandomForestClassifier(n_estimators=50, max_depth=3, random_state=42)\nforest.fit(X_train, y_train)\n\nprint(f\"Decision Tree Accuracy:  {accuracy_score(y_test, tree.predict(X_test)):.1%}\")\nprint(f\"Random Forest Accuracy:  {accuracy_score(y_test, forest.predict(X_test)):.1%}\")\n\nfeatures = [\"contract\", \"bill\", \"calls\", \"data\", \"satisfaction\"]\nprint(\"\\nFeature Importance:\")\nfor name, imp in sorted(zip(features, forest.feature_importances_), key=lambda x: -x[1]):\n    print(f\"  {name}: {imp:.1%}\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Banking Fraud Detection with Random Forests",
        content: `**JPMorgan Chase, Bank of America**, and other major banks use Random Forests as a critical component of their fraud detection systems.

**Why Random Forests for fraud?**

1. **High accuracy** — By combining hundreds of trees, Random Forests catch fraud patterns that a single model would miss
2. **Feature importance** — Banks can see which transaction features are most indicative of fraud (e.g., unusual location, transaction time, amount)
3. **Handling imbalanced data** — In fraud detection, 99.9% of transactions are legitimate. Random Forests can be tuned to handle this imbalance effectively
4. **Robustness** — A single unusual data point won't throw off the entire model (unlike a single Decision Tree)

**How it works in practice:**
- Each transaction generates 50-200 features in real-time
- A Random Forest with 500+ trees evaluates the transaction
- Each tree votes: "fraud" or "legitimate"
- If enough trees vote "fraud," the transaction is flagged for review or blocked

**Scale:**
- JPMorgan processes 8+ billion transactions annually
- Their AI systems, which include Random Forests, prevented over $1 billion in fraud losses in a single year
- Detection happens in under 100 milliseconds per transaction

**The "wisdom of crowds" effect:**
Just like asking 100 bank officers is better than asking 1, using 500 decision trees is dramatically more accurate than using a single tree. Each tree might make mistakes, but they make DIFFERENT mistakes, so the majority is almost always right.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "ml-rf-q1",
          question:
            "Why does a Random Forest typically outperform a single Decision Tree?",
          options: [
            {
              id: "a",
              text: "Because it uses a completely different algorithm",
            },
            {
              id: "b",
              text: "Because multiple trees with different perspectives vote together, averaging out individual errors",
            },
            {
              id: "c",
              text: "Because it uses more memory on the computer",
            },
            {
              id: "d",
              text: "Because it always uses deeper trees",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Random Forest's power comes from 'wisdom of crowds.' Each tree sees different random subsets of data and features, so they make different errors. When you combine their votes, the individual errors cancel out, leading to much more reliable predictions.",
        },
        {
          id: "ml-rf-q2",
          question:
            "What makes each tree in a Random Forest 'random' (different from the others)?",
          options: [
            {
              id: "a",
              text: "Each tree uses a completely different algorithm",
            },
            {
              id: "b",
              text: "Each tree trains on a random subset of data AND considers random subsets of features at each split",
            },
            {
              id: "c",
              text: "Each tree is trained on a different computer",
            },
            {
              id: "d",
              text: "The trees are randomly colored for visualization",
            },
          ],
          correctOptionId: "b",
          explanation:
            "Two sources of randomness make each tree unique: (1) Bootstrap sampling — each tree gets a random sample of the training data, and (2) Feature randomization — at each split, only a random subset of features is considered. This diversity is what makes the forest strong.",
        },
        {
          id: "ml-rf-q3",
          question:
            "In a Random Forest with 101 trees classifying an email as spam or not spam, how is the final prediction made?",
          options: [
            {
              id: "a",
              text: "The first tree's prediction is used",
            },
            {
              id: "b",
              text: "The prediction of the most accurate tree is used",
            },
            {
              id: "c",
              text: "Majority vote — if 51+ trees say spam, the prediction is spam",
            },
            {
              id: "d",
              text: "All trees must agree for a prediction to be made",
            },
          ],
          correctOptionId: "c",
          explanation:
            "Random Forests use majority voting for classification. With 101 trees, if 51 or more trees predict 'spam,' the final prediction is 'spam.' The majority threshold ensures that the most popular prediction among the diverse set of trees wins.",
        },
      ],
    },
  },
  {
    slug: "model-evaluation",
    title: "Model Evaluation & Metrics",
    order: 5,
    sections: [
      {
        type: "explanation",
        title: "How Do We Know If Our Model Is Good?",
        content: `Building a machine learning model is only half the job. The other half is figuring out: **how well does it actually work?** That's where evaluation metrics come in.

**The key metrics you need to know:**

**1. Accuracy** — What percentage of predictions were correct?
- Formula: (Correct Predictions) / (Total Predictions)
- Example: If your model correctly classified 90 out of 100 emails, accuracy = 90%
- Warning: Accuracy can be misleading! If 95% of emails are not spam, a model that ALWAYS says "not spam" would be 95% accurate but completely useless at catching spam.

**2. Precision** — When the model says "positive," how often is it right?
- Formula: True Positives / (True Positives + False Positives)
- Think of it as: "How much can I trust a positive prediction?"
- Example: Out of 20 emails flagged as spam, 18 were actually spam. Precision = 90%

**3. Recall (Sensitivity)** — Out of all actual positives, how many did the model catch?
- Formula: True Positives / (True Positives + False Negatives)
- Think of it as: "How many positives did the model miss?"
- Example: Out of 25 actual spam emails, the model caught 18. Recall = 72%

**4. F1 Score** — The harmonic mean of Precision and Recall
- Formula: 2 * (Precision * Recall) / (Precision + Recall)
- Use when you need a single number that balances both Precision and Recall
- Ranges from 0 (worst) to 1 (best)

**The Confusion Matrix** ties it all together — it's a table showing True Positives, True Negatives, False Positives, and False Negatives.

**When to use which metric?**
- **Spam filter** -> Prioritize Precision (don't want legitimate emails in spam)
- **Cancer screening** -> Prioritize Recall (don't want to miss a cancer case)
- **General purpose** -> Use F1 Score (balance of both)`,
      },
      {
        type: "daily-example",
        title: "Medical Testing: False Positives & False Negatives",
        content: `Imagine a hospital runs a test for a disease on 1000 patients. The test is not perfect — no test is.

**Results:**
- 50 patients actually have the disease
- 950 patients are healthy

**What the test says:**
- Test correctly identifies 45 sick patients as "positive" (**True Positives**)
- Test misses 5 sick patients, saying they're "negative" (**False Negatives** - DANGEROUS!)
- Test correctly identifies 900 healthy patients as "negative" (**True Negatives**)
- Test wrongly flags 50 healthy patients as "positive" (**False Positives** - causes anxiety)

**Let's calculate the metrics:**
- **Accuracy** = (45 + 900) / 1000 = **94.5%** (sounds great!)
- **Precision** = 45 / (45 + 50) = **47.4%** (yikes — only half the positive results are real!)
- **Recall** = 45 / (45 + 5) = **90%** (catches most sick patients)
- **F1 Score** = 2 * (0.474 * 0.90) / (0.474 + 0.90) = **62.1%**

**The lesson:** 94.5% accuracy sounds impressive, but the precision is only 47.4%! This means if you test positive, there's a coin-flip chance you're actually healthy. This is why doctors always order follow-up tests.

In medicine, **Recall is king** — we'd rather have 100 false alarms than miss 1 truly sick patient. In spam filtering, **Precision matters more** — we'd rather let a spam email through than send an important email to junk.`,
      },
      {
        type: "diagram",
        title: "The Confusion Matrix Explained",
        content: "Understanding the building blocks of all evaluation metrics",
        metadata: {
          mermaidCode: `graph TD
    A["All Predictions"] --> B["Predicted Positive"]
    A --> C["Predicted Negative"]
    B --> D["Actually Positive<br/>TRUE POSITIVE<br/>Correctly caught!"]
    B --> E["Actually Negative<br/>FALSE POSITIVE<br/>False alarm"]
    C --> F["Actually Positive<br/>FALSE NEGATIVE<br/>Missed! Dangerous"]
    C --> G["Actually Negative<br/>TRUE NEGATIVE<br/>Correctly cleared"]
    D --> H["Precision = TP / (TP + FP)<br/>How trustworthy are positive predictions?"]
    D --> I["Recall = TP / (TP + FN)<br/>How many positives did we catch?"]
    style D fill:#f0fdf4,stroke:#22c55e
    style E fill:#fefce8,stroke:#eab308
    style F fill:#fef2f2,stroke:#ef4444
    style G fill:#f0fdf4,stroke:#22c55e
    style H fill:#eff6ff,stroke:#3b82f6
    style I fill:#fdf4ff,stroke:#a855f7`,
          caption:
            "The Confusion Matrix shows four outcomes: True Positives, True Negatives, False Positives, and False Negatives — the foundation of all evaluation metrics",
        },
      },
      {
        type: "code-example",
        title: "Calculating All Metrics in Python",
        content:
          "Let's build a classifier and compute every important evaluation metric:",
        metadata: {
          language: "python",
          code: "import numpy as np\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import (\n    accuracy_score,\n    precision_score,\n    recall_score,\n    f1_score,\n    confusion_matrix,\n    classification_report,\n)\n\n# Simulated medical test data\n# Features: [age, blood_pressure, cholesterol, blood_sugar, heart_rate]\nnp.random.seed(42)\nn_samples = 200\nX = np.random.randn(n_samples, 5)\n# Create labels with some pattern\ny = ((X[:, 0] + X[:, 2] * 0.5 + X[:, 4] * 0.3 + np.random.randn(n_samples) * 0.5) > 0.5).astype(int)\n\n# Split data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)\n\n# Train model\nmodel = RandomForestClassifier(n_estimators=100, random_state=42)\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)\n\n# === ALL THE METRICS ===\nprint(\"=\" * 50)\nprint(\"MODEL EVALUATION METRICS\")\nprint(\"=\" * 50)\n\n# 1. Accuracy\nprint(f\"\\n1. Accuracy:  {accuracy_score(y_test, y_pred):.1%}\")\nprint(\"   (What % of all predictions were correct?)\")\n\n# 2. Precision\nprint(f\"\\n2. Precision: {precision_score(y_test, y_pred):.1%}\")\nprint(\"   (When we said 'positive', how often were we right?)\")\n\n# 3. Recall\nprint(f\"\\n3. Recall:    {recall_score(y_test, y_pred):.1%}\")\nprint(\"   (Out of all actual positives, how many did we catch?)\")\n\n# 4. F1 Score\nprint(f\"\\n4. F1 Score:  {f1_score(y_test, y_pred):.1%}\")\nprint(\"   (Balance of precision and recall)\")\n\n# 5. Confusion Matrix\nprint(\"\\n5. Confusion Matrix:\")\ncm = confusion_matrix(y_test, y_pred)\nprint(f\"   True Negatives:  {cm[0][0]}  |  False Positives: {cm[0][1]}\")\nprint(f\"   False Negatives: {cm[1][0]}  |  True Positives:  {cm[1][1]}\")\n\n# 6. Full Classification Report\nprint(\"\\n6. Full Report:\")\nprint(classification_report(y_test, y_pred, target_names=[\"Healthy\", \"Disease\"]))",
          filename: "model_evaluation_metrics.py",
        },
      },
      {
        type: "exercise",
        title: "Evaluate a Classifier",
        content: "Calculate metrics from a confusion matrix",
        metadata: {
          prompt:
            "Given the following predictions from a model that detects fraudulent transactions: y_true = [0,0,1,1,0,1,0,1,1,0,1,0,0,1,1,0,0,1,0,1] and y_pred = [0,1,1,1,0,0,0,1,1,0,1,0,1,1,0,0,0,1,0,1], calculate accuracy, precision, recall, F1 score, and display the confusion matrix. Then explain: is this model better suited for catching all frauds (high recall) or for being right when it says fraud (high precision)?",
          hints: [
            "Use sklearn.metrics for all calculations",
            "Look at whether False Negatives or False Positives are higher",
            "For fraud detection, recall is usually more important (missing a fraud is costly)",
            "The confusion matrix will show you the exact error distribution",
          ],
          sampleSolution: "import numpy as np\nfrom sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix\n\ny_true = [0,0,1,1,0,1,0,1,1,0,1,0,0,1,1,0,0,1,0,1]\ny_pred = [0,1,1,1,0,0,0,1,1,0,1,0,1,1,0,0,0,1,0,1]\n\nprint(f\"Accuracy:  {accuracy_score(y_true, y_pred):.1%}\")\nprint(f\"Precision: {precision_score(y_true, y_pred):.1%}\")\nprint(f\"Recall:    {recall_score(y_true, y_pred):.1%}\")\nprint(f\"F1 Score:  {f1_score(y_true, y_pred):.1%}\")\n\ncm = confusion_matrix(y_true, y_pred)\nprint(f\"\\nConfusion Matrix:\")\nprint(f\"  TN={cm[0][0]}  FP={cm[0][1]}\")\nprint(f\"  FN={cm[1][0]}  TP={cm[1][1]}\")\n\nprint(f\"\\nAnalysis:\")\nprint(f\"  False Negatives (missed frauds): {cm[1][0]}\")\nprint(f\"  False Positives (false alarms):  {cm[0][1]}\")\nprint(f\"  This model has moderate recall - it misses some frauds.\")\nprint(f\"  For fraud detection, we should tune for higher recall.\")",
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Safety Metrics in Autonomous Vehicles",
        content: `**Waymo, Tesla, and Cruise** face one of the hardest model evaluation challenges: their AI must be evaluated for **life-or-death decisions**.

**Why standard accuracy isn't enough:**
- An autonomous vehicle might have 99.99% accuracy in detecting pedestrians
- But with 10,000 pedestrians encountered per day, that means 1 miss per day — which could be fatal
- For self-driving cars, **recall for pedestrian detection must be 99.9999%+**

**The metrics that matter:**

1. **Recall for obstacles/pedestrians** must be near-perfect
   - Missing a pedestrian (False Negative) = potential fatality
   - A "phantom braking" (False Positive) = inconvenience but safe

2. **Precision for lane detection** must be high
   - False lane markings could cause the car to swerve dangerously

3. **Custom metrics:**
   - "Miles between disengagements" (how far can it drive without human intervention?)
   - "Reaction time" (how quickly does it detect and respond?)
   - "Edge case performance" (how does it handle unusual scenarios?)

**The evaluation process:**
- Waymo's vehicles have driven 20+ million miles on public roads
- They run billions of simulated miles to test edge cases
- Every single "disengagement" (when the human takes over) is analyzed
- They track metrics separately for different conditions: rain, night, construction zones, school zones

**Key insight:** In safety-critical applications, you don't just need high metrics — you need to understand exactly WHERE and WHEN your model fails. A model that's 99.9% accurate overall but only 90% accurate in rain is unacceptable for self-driving cars.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "ml-eval-q1",
          question:
            "A cancer screening test has 99% accuracy but only 10% precision. What does this mean?",
          options: [
            {
              id: "a",
              text: "The test is excellent and should be trusted completely",
            },
            {
              id: "b",
              text: "Most positive test results are actually false alarms, even though overall accuracy is high",
            },
            {
              id: "c",
              text: "The test never misses any cancer cases",
            },
            {
              id: "d",
              text: "The test is broken and gives random results",
            },
          ],
          correctOptionId: "b",
          explanation:
            "10% precision means that out of every 10 people the test says have cancer, only 1 actually does. The 99% accuracy is misleading because cancer is rare — if only 1% of people have cancer, always saying 'no cancer' would also be 99% accurate! This is why precision and recall matter more than accuracy for rare events.",
        },
        {
          id: "ml-eval-q2",
          question:
            "In fraud detection, why is Recall typically more important than Precision?",
          options: [
            {
              id: "a",
              text: "Because precision is always zero in fraud detection",
            },
            {
              id: "b",
              text: "Because missing a fraudulent transaction (False Negative) is much more costly than a false alarm (False Positive)",
            },
            {
              id: "c",
              text: "Because recall is easier to calculate",
            },
            {
              id: "d",
              text: "Because fraud is always easy to detect",
            },
          ],
          correctOptionId: "b",
          explanation:
            "A missed fraud (False Negative) means real financial loss for the victim and the bank. A false alarm (False Positive) just means a legitimate transaction gets temporarily flagged — an inconvenience, but no money is lost. Since the cost of missing fraud far exceeds the cost of a false alarm, recall is prioritized.",
        },
        {
          id: "ml-eval-q3",
          question:
            "What is the F1 Score, and when should you use it?",
          options: [
            {
              id: "a",
              text: "It's the same as accuracy, used for all problems",
            },
            {
              id: "b",
              text: "It's the harmonic mean of precision and recall, used when you need to balance both",
            },
            {
              id: "c",
              text: "It measures how fast the model runs",
            },
            {
              id: "d",
              text: "It counts the number of features in the dataset",
            },
          ],
          correctOptionId: "b",
          explanation:
            "F1 Score = 2 * (Precision * Recall) / (Precision + Recall). It gives a single number that balances both metrics. Use F1 when both false positives and false negatives are important and you want one number to compare models. It ranges from 0 (worst) to 1 (best).",
        },
      ],
    },
  },
];
