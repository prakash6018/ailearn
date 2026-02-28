import type { Topic } from "@/types/module";

export const beginnerTopics: Topic[] = [
  {
    slug: "python-basics",
    title: "Python Basics for AI",
    order: 1,
    sections: [
      {
        type: "explanation",
        title: "What is Python & Why AI Engineers Use It",
        content: `Python is a programming language that reads almost like English. It's the #1 language for AI and machine learning because:

- **Simple syntax** — You can write powerful programs with fewer lines of code
- **Huge ecosystem** — Libraries like NumPy, Pandas, TensorFlow, and PyTorch do the heavy lifting
- **Community** — Millions of AI engineers use Python, so help is always available

Think of Python as the universal remote control for AI. You don't need to build the TV from scratch — you just need to know which buttons to press.`,
      },
      {
        type: "daily-example",
        title: "Python is Like a Recipe",
        content: `Imagine you're following a cooking recipe:

1. **Variables** are your ingredients: \`flour = 2\` (2 cups of flour)
2. **Functions** are cooking steps: \`mix(flour, sugar)\` combines ingredients
3. **Loops** are repeated actions: "Stir for 5 minutes" = \`for i in range(5): stir()\`
4. **Conditions** are decision points: "If batter is thick, add milk"

Just like a recipe transforms raw ingredients into a dish, Python transforms raw data into predictions!`,
      },
      {
        type: "diagram",
        title: "Python in the AI Pipeline",
        content: "How Python connects the AI workflow",
        metadata: {
          mermaidCode: `graph LR
    A[📊 Raw Data] --> B[🐍 Python Script]
    B --> C[🧹 Clean Data]
    C --> D[🤖 Train Model]
    D --> E[📈 Predictions]
    E --> F[🚀 Deploy]
    style A fill:#f0fdf4,stroke:#22c55e
    style B fill:#fefce8,stroke:#eab308
    style D fill:#eff6ff,stroke:#3b82f6
    style F fill:#fdf2f8,stroke:#ec4899`,
          caption: "Python is used at every stage of the AI pipeline",
        },
      },
      {
        type: "code-example",
        title: "Your First AI-Related Python Code",
        content: "Here's a simple example that calculates the average of exam scores — a fundamental operation in data science:",
        metadata: {
          language: "python",
          code: `# Step 1: Store data in a list (like a spreadsheet column)
exam_scores = [85, 92, 78, 95, 88, 76, 91]

# Step 2: Calculate the average (mean)
average = sum(exam_scores) / len(exam_scores)
print(f"Average score: {average:.1f}")

# Step 3: Find who scored above average
above_average = [s for s in exam_scores if s > average]
print(f"Scores above average: {above_average}")

# Step 4: Simple prediction — if trend continues
# This is the seed of machine learning!
trend = exam_scores[-1] - exam_scores[0]
next_predicted = exam_scores[-1] + trend / len(exam_scores)
print(f"Predicted next score: {next_predicted:.1f}")`,
          filename: "first_ai_code.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself",
        content: "Calculate basic statistics from data",
        metadata: {
          prompt:
            "Given a list of daily temperatures `temps = [72, 75, 68, 80, 77, 73, 85]`, write Python code to find: (1) the highest temperature, (2) the lowest temperature, and (3) the average temperature.",
          hints: [
            "Use max() and min() built-in functions",
            "Average = sum(list) / len(list)",
            "Use f-strings for clean output: f\"Max: {max_temp}\"",
          ],
          sampleSolution: `temps = [72, 75, 68, 80, 77, 73, 85]

max_temp = max(temps)
min_temp = min(temps)
avg_temp = sum(temps) / len(temps)

print(f"Highest: {max_temp}°F")
print(f"Lowest: {min_temp}°F")
print(f"Average: {avg_temp:.1f}°F")`,
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Python at Netflix",
        content: `**Netflix** uses Python extensively in their AI stack:

- **Recommendation Engine** — Python scripts process billions of viewing events to suggest what you should watch next
- **A/B Testing** — Python analyzes experiments on UI changes across 200+ million users
- **Content Analytics** — Python models predict which shows will be hits before they're even produced

The same Python basics you just learned — variables, lists, loops, functions — are the building blocks Netflix engineers use daily. The difference? They work with millions of data points instead of seven exam scores.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "beginner-python-q1",
          question: "Why is Python the most popular language for AI?",
          options: [
            { id: "a", text: "It's the fastest programming language" },
            { id: "b", text: "It has simple syntax and a huge AI library ecosystem" },
            { id: "c", text: "It was specifically designed for AI" },
            { id: "d", text: "It's the only language that can do math" },
          ],
          correctOptionId: "b",
          explanation:
            "Python isn't the fastest language (C++ is faster), but its simple syntax and massive ecosystem of AI libraries (NumPy, TensorFlow, PyTorch) make it the most productive choice for AI development.",
        },
        {
          id: "beginner-python-q2",
          question: "What does `len([10, 20, 30])` return in Python?",
          options: [
            { id: "a", text: "60 (the sum)" },
            { id: "b", text: "30 (the last element)" },
            { id: "c", text: "3 (the number of elements)" },
            { id: "d", text: "10 (the first element)" },
          ],
          correctOptionId: "c",
          explanation:
            "`len()` returns the length (count of items) in a list. The list [10, 20, 30] has 3 elements, so len() returns 3. This is crucial in ML for knowing your dataset size!",
        },
        {
          id: "beginner-python-q3",
          question:
            "In AI, what is the first step before training a model?",
          options: [
            { id: "a", text: "Deploy to production" },
            { id: "b", text: "Collect and clean data" },
            { id: "c", text: "Choose the fanciest algorithm" },
            { id: "d", text: "Buy expensive GPUs" },
          ],
          correctOptionId: "b",
          explanation:
            "Data is the foundation of AI. Before any model can learn, you need quality data that's been cleaned and prepared. 'Garbage in, garbage out' is the #1 rule in machine learning.",
        },
      ],
    },
  },
  {
    slug: "statistics-for-ml",
    title: "Statistics for Machine Learning",
    order: 2,
    relatedDemoSlug: "linear-regression",
    sections: [
      {
        type: "explanation",
        title: "Why Statistics Matters for AI",
        content: `Statistics is the language that data speaks. Before any AI model can learn, you need to understand your data — and statistics gives you the tools to do that.

Key concepts every AI engineer needs:

- **Mean (Average)** — The center of your data. "What's typical?"
- **Standard Deviation** — How spread out the data is. "How much variety?"
- **Correlation** — How two things move together. "When X goes up, does Y go up too?"
- **Probability** — How likely something is to happen. "What are the chances?"

Machine learning IS applied statistics. When a model "learns", it's finding statistical patterns in data.`,
      },
      {
        type: "daily-example",
        title: "Statistics in Your Weather App",
        content: `Your weather app is pure statistics:

- **"High of 75°F"** — That's a **mean** of temperature predictions from multiple models
- **"60% chance of rain"** — That's **probability** based on historical patterns
- **"Warmer than average"** — Comparing today to the **mean** of historical data
- **"Temperature range: 68-82°F"** — That's showing **standard deviation** (spread)

When the app says "75°F ± 5°F", it's telling you the prediction (mean) and uncertainty (standard deviation). Every AI model works the same way — making predictions with a measure of confidence.`,
      },
      {
        type: "diagram",
        title: "The Normal Distribution — The Bell Curve",
        content: "Most natural data follows this pattern",
        metadata: {
          mermaidCode: `graph TD
    A["📊 Normal Distribution<br/>(Bell Curve)"] --> B["68% of data within 1 SD"]
    A --> C["95% of data within 2 SD"]
    A --> D["99.7% of data within 3 SD"]
    B --> E["Example: Most exam scores<br/>cluster around the average"]
    C --> F["Example: Very few students<br/>score extremely high or low"]
    D --> G["Example: Almost impossible<br/>to score 0 or 100"]
    style A fill:#eff6ff,stroke:#3b82f6
    style B fill:#f0fdf4,stroke:#22c55e
    style C fill:#fefce8,stroke:#eab308
    style D fill:#fef2f2,stroke:#ef4444`,
          caption:
            "The bell curve shows how data naturally distributes — most values cluster around the average",
        },
      },
      {
        type: "code-example",
        title: "Statistics in Action with Python",
        content: "Let's calculate real statistics that ML models use:",
        metadata: {
          language: "python",
          code: "import numpy as np  # The backbone of numerical Python\n\n# House prices dataset (in thousands)\nprices = [250, 275, 300, 310, 280, 350, 290, 265, 320, 295]\n\n# MEAN — What's the typical price?\nmean_price = np.mean(prices)\nprint(f\"Average price: ${mean_price:.0f}K\")\n\n# STANDARD DEVIATION — How much do prices vary?\nstd_price = np.std(prices)\nprint(f\"Price variation: ±${std_price:.0f}K\")\n\n# CORRELATION — Do bigger houses cost more?\nsizes = [1200, 1400, 1600, 1700, 1350, 2000, 1500, 1250, 1800, 1550]\ncorrelation = np.corrcoef(sizes, prices)[0, 1]\nprint(f\"Size-Price correlation: {correlation:.2f}\")\n# Close to 1.0 = strong positive relationship!\n\n# This correlation is exactly what Linear Regression learns!\nprint(f\"\\nML Insight: A correlation of {correlation:.2f} means\")\nprint(\"a Linear Regression model can predict prices from size!\")",
          filename: "statistics_for_ml.py",
        },
      },
      {
        type: "exercise",
        title: "Try It Yourself",
        content: "Analyze a dataset using statistics",
        metadata: {
          prompt:
            "Given student study hours and exam scores, calculate: (1) the average study hours, (2) the average score, and (3) determine if studying more generally leads to higher scores (positive correlation).",
          hints: [
            "Study hours: [2, 3, 5, 7, 4, 6, 8, 1, 5, 6]",
            "Exam scores: [65, 70, 80, 90, 72, 85, 95, 55, 78, 82]",
            "Use np.corrcoef() to find correlation — a value > 0.7 means strong positive relationship",
          ],
          sampleSolution: `import numpy as np

hours = [2, 3, 5, 7, 4, 6, 8, 1, 5, 6]
scores = [65, 70, 80, 90, 72, 85, 95, 55, 78, 82]

avg_hours = np.mean(hours)
avg_score = np.mean(scores)
correlation = np.corrcoef(hours, scores)[0, 1]

print(f"Avg study hours: {avg_hours:.1f}")
print(f"Avg exam score: {avg_score:.1f}")
print(f"Correlation: {correlation:.2f}")
print(f"More studying = higher scores? {'Yes!' if correlation > 0.7 else 'Weak relationship'}") `,
          solutionLanguage: "python",
        },
      },
      {
        type: "industry-use-case",
        title: "Statistics at Spotify",
        content: `**Spotify** uses statistics as the foundation of their recommendation engine:

- **Distribution Analysis** — Understanding listening patterns: most users listen 1-2 hours/day (mean), some listen 8+ hours (outliers)
- **Correlation** — If users who like Artist A also like Artist B (high correlation), recommend B to A-fans
- **A/B Testing** — Using statistical significance to decide if a new playlist algorithm actually improves engagement
- **Bayesian Statistics** — Updating recommendations in real-time as you skip or replay songs

The mean, standard deviation, and correlation you just learned? Spotify's algorithms compute these across 500+ million users and 100+ million songs.`,
      },
    ],
    quiz: {
      questions: [
        {
          id: "beginner-stats-q1",
          question:
            "If a dataset has a standard deviation of 0, what does that mean?",
          options: [
            { id: "a", text: "The data is very spread out" },
            { id: "b", text: "All values in the dataset are identical" },
            { id: "c", text: "The average is zero" },
            { id: "d", text: "The dataset is empty" },
          ],
          correctOptionId: "b",
          explanation:
            "Standard deviation measures spread. If it's 0, there's zero spread — every value is exactly the same as the mean. This rarely happens with real data!",
        },
        {
          id: "beginner-stats-q2",
          question: "A correlation of -0.95 between X and Y means:",
          options: [
            { id: "a", text: "X and Y are not related at all" },
            { id: "b", text: "When X increases, Y strongly increases" },
            { id: "c", text: "When X increases, Y strongly decreases" },
            { id: "d", text: "The data is invalid" },
          ],
          correctOptionId: "c",
          explanation:
            "A correlation of -0.95 is a strong NEGATIVE correlation. Example: as temperature rises, hot chocolate sales drop. The sign tells direction, the magnitude (0.95 is close to 1) tells strength.",
        },
        {
          id: "beginner-stats-q3",
          question:
            "Why is understanding data distribution important before training an ML model?",
          options: [
            { id: "a", text: "It makes the code run faster" },
            {
              id: "b",
              text: "It helps choose the right algorithm and detect data quality issues",
            },
            { id: "c", text: "It's not important, just train the model" },
            { id: "d", text: "It only matters for visualization" },
          ],
          correctOptionId: "b",
          explanation:
            "Data distribution reveals outliers, skewness, and patterns that guide algorithm selection. A model trained on poorly understood data will give poor predictions — 'garbage in, garbage out!'",
        },
      ],
    },
  },
];
