import type { DemoMeta } from "@/types/demo";

export const demos: DemoMeta[] = [
  {
    slug: "linear-regression",
    title: "Linear Regression Explorer",
    description:
      "Add data points, train a model in your browser with TensorFlow.js, and watch the regression line fit in real-time.",
    moduleSlug: "machine-learning",
    topicSlug: "linear-regression",
    techStack: ["TensorFlow.js", "Recharts"],
    difficulty: "beginner",
    estimatedMinutes: 10,
    isAvailable: true,
  },
  {
    slug: "decision-tree",
    title: "Decision Tree Visualizer",
    description:
      "See how a decision tree splits data to make predictions. Adjust depth and criteria interactively.",
    moduleSlug: "machine-learning",
    topicSlug: "decision-trees",
    techStack: ["SVG", "TypeScript"],
    difficulty: "beginner",
    estimatedMinutes: 8,
    isAvailable: false,
  },
  {
    slug: "neural-network",
    title: "Neural Network Playground",
    description:
      "Build and train a neural network with configurable layers. Watch weights update during training.",
    moduleSlug: "deep-learning",
    topicSlug: "neural-networks",
    techStack: ["TensorFlow.js", "Canvas"],
    difficulty: "intermediate",
    estimatedMinutes: 15,
    isAvailable: false,
  },
  {
    slug: "cnn-classifier",
    title: "CNN Image Classifier",
    description:
      "Upload an image and classify it using a pre-trained MobileNet model running in your browser.",
    moduleSlug: "computer-vision",
    topicSlug: "cnns",
    techStack: ["TensorFlow.js", "MobileNet"],
    difficulty: "intermediate",
    estimatedMinutes: 10,
    isAvailable: false,
  },
  {
    slug: "sentiment-analysis",
    title: "Sentiment Analyzer",
    description:
      "Type text and see real-time sentiment analysis with word-level contribution highlights.",
    moduleSlug: "nlp",
    topicSlug: "sentiment-analysis",
    techStack: ["TensorFlow.js"],
    difficulty: "intermediate",
    estimatedMinutes: 8,
    isAvailable: false,
  },
  {
    slug: "recommendation-system",
    title: "Movie Recommender Simulator",
    description:
      "Rate movies and see collaborative filtering generate personalized recommendations.",
    moduleSlug: "recommendation-systems",
    topicSlug: "collaborative-filtering",
    techStack: ["TypeScript", "Recharts"],
    difficulty: "beginner",
    estimatedMinutes: 10,
    isAvailable: false,
  },
  {
    slug: "attention-mechanism",
    title: "Attention Mechanism Visualizer",
    description:
      "See how transformer attention weights connect tokens. Interactive heatmap visualization.",
    moduleSlug: "nlp",
    topicSlug: "transformers",
    techStack: ["SVG", "TypeScript"],
    difficulty: "advanced",
    estimatedMinutes: 12,
    isAvailable: false,
  },
  {
    slug: "kafka-pipeline",
    title: "Data Pipeline Animation",
    description:
      "Watch data flow through a Kafka-style streaming pipeline with producers, topics, and consumers.",
    moduleSlug: "data-engineering",
    topicSlug: "streaming-pipelines",
    techStack: ["CSS Animation", "SVG"],
    difficulty: "beginner",
    estimatedMinutes: 5,
    isAvailable: false,
  },
  {
    slug: "deployment-simulator",
    title: "Deployment Architecture Simulator",
    description:
      "Configure deployment options and see the generated architecture with cost and performance metrics.",
    moduleSlug: "mlops",
    topicSlug: "model-deployment",
    techStack: ["Mermaid.js", "Recharts"],
    difficulty: "intermediate",
    estimatedMinutes: 10,
    isAvailable: false,
  },
];

export function getDemo(slug: string): DemoMeta | undefined {
  return demos.find((d) => d.slug === slug);
}
