import type { Module } from "@/types/module";
import { beginnerTopics } from "./topics/beginner";
import { machineLearningTopics } from "./topics/machine-learning";
import { deepLearningTopics } from "./topics/deep-learning";
import { nlpTopics } from "./topics/nlp";
import { computerVisionTopics } from "./topics/computer-vision";
import { recommendationSystemsTopics } from "./topics/recommendation-systems";
import { llmsTopics } from "./topics/llms";
import { dataEngineeringTopics } from "./topics/data-engineering";
import { mlopsTopics } from "./topics/mlops";
import { productionAiTopics } from "./topics/production-ai";

export const modules: Module[] = [
  {
    slug: "beginner",
    title: "Beginner — Python & Statistics",
    shortTitle: "Beginner",
    description:
      "Start your AI journey with Python fundamentals and essential statistics for machine learning.",
    icon: "GraduationCap",
    order: 1,
    color: "emerald",
    prerequisites: [],
    topics: beginnerTopics,
    estimatedHours: 4,
  },
  {
    slug: "machine-learning",
    title: "Machine Learning Foundations",
    shortTitle: "Machine Learning",
    description:
      "Learn core ML algorithms — linear regression, decision trees, random forests, and model evaluation.",
    icon: "Brain",
    order: 2,
    color: "blue",
    prerequisites: ["beginner"],
    topics: machineLearningTopics,
    estimatedHours: 8,
  },
  {
    slug: "deep-learning",
    title: "Deep Learning & Neural Networks",
    shortTitle: "Deep Learning",
    description:
      "Understand neural networks, backpropagation, CNNs, RNNs, and training techniques.",
    icon: "Layers",
    order: 3,
    color: "purple",
    prerequisites: ["machine-learning"],
    topics: deepLearningTopics,
    estimatedHours: 10,
  },
  {
    slug: "nlp",
    title: "Natural Language Processing",
    shortTitle: "NLP",
    description:
      "Text processing, embeddings, sequence models, and transformer architecture.",
    icon: "MessageSquare",
    order: 4,
    color: "orange",
    prerequisites: ["deep-learning"],
    topics: nlpTopics,
    estimatedHours: 8,
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    shortTitle: "Computer Vision",
    description:
      "Image classification, object detection, segmentation, and visual understanding.",
    icon: "Eye",
    order: 5,
    color: "pink",
    prerequisites: ["deep-learning"],
    topics: computerVisionTopics,
    estimatedHours: 8,
  },
  {
    slug: "recommendation-systems",
    title: "Recommendation Systems",
    shortTitle: "Recommendations",
    description:
      "Collaborative filtering, content-based, hybrid systems, and real-world recommender design.",
    icon: "Star",
    order: 6,
    color: "yellow",
    prerequisites: ["machine-learning"],
    topics: recommendationSystemsTopics,
    estimatedHours: 6,
  },
  {
    slug: "llms",
    title: "Large Language Models",
    shortTitle: "LLMs",
    description:
      "GPT architecture, prompt engineering, fine-tuning, RAG, and building LLM applications.",
    icon: "Sparkles",
    order: 7,
    color: "red",
    prerequisites: ["nlp"],
    topics: llmsTopics,
    estimatedHours: 8,
  },
  {
    slug: "data-engineering",
    title: "Data Engineering Concepts",
    shortTitle: "Data Engineering",
    description:
      "Data pipelines, ETL, streaming with Kafka, data warehousing, and feature stores.",
    icon: "Database",
    order: 8,
    color: "cyan",
    prerequisites: ["beginner"],
    topics: dataEngineeringTopics,
    estimatedHours: 6,
  },
  {
    slug: "mlops",
    title: "MLOps & Deployment",
    shortTitle: "MLOps",
    description:
      "Model serving, CI/CD for ML, monitoring, experiment tracking, and infrastructure.",
    icon: "Settings",
    order: 9,
    color: "indigo",
    prerequisites: ["machine-learning"],
    topics: mlopsTopics,
    estimatedHours: 6,
  },
  {
    slug: "production-ai",
    title: "Production AI Systems",
    shortTitle: "Production AI",
    description:
      "Scalable AI architecture, system design, cost optimization, and enterprise patterns.",
    icon: "Rocket",
    order: 10,
    color: "teal",
    prerequisites: ["mlops", "data-engineering"],
    topics: productionAiTopics,
    estimatedHours: 8,
  },
];

export function getModule(slug: string): Module | undefined {
  return modules.find((m) => m.slug === slug);
}

export function getTopic(moduleSlug: string, topicSlug: string) {
  const mod = getModule(moduleSlug);
  return mod?.topics.find((t) => t.slug === topicSlug);
}
