"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Cpu, Database, Rocket, BarChart3 } from "lucide-react";
import type { ProblemType, DatasetSize, DeploymentStyle } from "@/types/simulation";

const MermaidRenderer = dynamic(
  () => import("@/components/shared/mermaid-renderer").then((m) => m.MermaidRenderer),
  { ssr: false, loading: () => <div className="h-48 animate-pulse rounded bg-muted" /> }
);

const problems: { value: ProblemType; label: string; icon: string }[] = [
  { value: "fraud-detection", label: "Fraud Detection", icon: "Shield" },
  { value: "recommendation", label: "Recommendation Engine", icon: "Star" },
  { value: "nlp", label: "NLP / Text Analysis", icon: "MessageSquare" },
  { value: "vision", label: "Computer Vision", icon: "Eye" },
];

const datasetSizes: { value: DatasetSize; label: string; desc: string }[] = [
  { value: "small", label: "Small", desc: "< 10K rows" },
  { value: "medium", label: "Medium", desc: "10K–1M rows" },
  { value: "large", label: "Large", desc: "1M–100M rows" },
  { value: "enterprise", label: "1TB+", desc: "Enterprise scale" },
];

const deployments: { value: DeploymentStyle; label: string; desc: string }[] = [
  { value: "batch", label: "Batch Processing", desc: "Periodic predictions" },
  { value: "real-time", label: "Real-Time", desc: "< 100ms latency" },
];

function generateDiagram(
  problem: ProblemType,
  size: DatasetSize,
  deploy: DeploymentStyle
): string {
  const isRealTime = deploy === "real-time";
  const isLarge = size === "large" || size === "enterprise";

  if (isRealTime && isLarge) {
    return `graph LR
    A[Client] --> B[API Gateway / Load Balancer]
    B --> C[Model Serving Cluster]
    C --> D[Feature Store - Redis]
    D --> E[ML Model - GPU]
    E --> F[Response Cache]
    F --> B
    G[Data Lake] --> H[Training Pipeline]
    H --> I[Model Registry]
    I --> C
    J[Kafka Stream] --> D
    style B fill:#dbeafe,stroke:#3b82f6
    style E fill:#fef3c7,stroke:#f59e0b
    style J fill:#d1fae5,stroke:#10b981`;
  }
  if (isRealTime) {
    return `graph LR
    A[Client] --> B[API Gateway]
    B --> C[Model Server]
    C --> D[Feature Lookup]
    D --> E[ML Model]
    E --> B
    F[Training Data] --> G[Train Pipeline]
    G --> H[Model Registry]
    H --> C
    style C fill:#dbeafe,stroke:#3b82f6
    style E fill:#fef3c7,stroke:#f59e0b`;
  }
  if (isLarge) {
    return `graph LR
    A[Data Lake / S3] --> B[Spark ETL]
    B --> C[Feature Store]
    C --> D[Training - Distributed]
    D --> E[Model Registry]
    E --> F[Batch Inference]
    F --> G[Results DB]
    G --> H[Dashboard / API]
    style B fill:#d1fae5,stroke:#10b981
    style D fill:#fef3c7,stroke:#f59e0b
    style F fill:#dbeafe,stroke:#3b82f6`;
  }
  return `graph LR
    A[CSV / DB] --> B[Python Script]
    B --> C[Train Model]
    C --> D[Save Model]
    D --> E[Batch Predict]
    E --> F[Results]
    style C fill:#fef3c7,stroke:#f59e0b`;
}

function getScalingExplanation(size: DatasetSize, deploy: DeploymentStyle): string {
  if (size === "enterprise" && deploy === "real-time") {
    return "At enterprise scale with real-time requirements, you need distributed model serving (e.g., TF Serving on Kubernetes), a feature store (Redis/Feast) for sub-millisecond feature lookups, a streaming pipeline (Kafka) for continuous data ingestion, and auto-scaling to handle traffic spikes. Expect 5-15 GPU instances minimum.";
  }
  if (size === "large") {
    return "Large datasets require distributed training (Spark ML or distributed TensorFlow) and batch inference pipelines. Consider using a data lake (S3/GCS) with columnar formats (Parquet) and a feature store for consistent features between training and serving.";
  }
  if (deploy === "real-time") {
    return "Real-time serving needs an API layer (FastAPI/Flask), model server (TF Serving/TorchServe), and response caching. For medium data, a single GPU instance with auto-scaling typically suffices.";
  }
  return "Small batch workloads can run on a single machine with a cron job. Use scikit-learn or a simple TensorFlow model, save predictions to a database, and serve via a dashboard.";
}

function getMetrics(size: DatasetSize, deploy: DeploymentStyle) {
  const isRT = deploy === "real-time";
  const isLarge = size === "large" || size === "enterprise";
  return [
    { name: "Latency", value: isRT ? (isLarge ? "45ms" : "25ms") : "N/A (batch)", status: isRT ? (isLarge ? "warning" : "healthy") : "healthy" },
    { name: "Throughput", value: isRT ? (isLarge ? "5000 req/s" : "500 req/s") : isLarge ? "1M rows/hr" : "10K rows/hr", status: "healthy" },
    { name: "GPU Utilization", value: isLarge ? "78%" : "35%", status: isLarge ? "warning" : "healthy" },
    { name: "Monthly Cost", value: isLarge ? (isRT ? "$8,500" : "$2,200") : isRT ? "$450" : "$50", status: isLarge ? "warning" : "healthy" },
  ];
}

export default function SimulationPage() {
  const [problem, setProblem] = useState<ProblemType>("fraud-detection");
  const [datasetSize, setDatasetSize] = useState<DatasetSize>("medium");
  const [deployment, setDeployment] = useState<DeploymentStyle>("real-time");
  const [generated, setGenerated] = useState(false);

  const diagram = generateDiagram(problem, datasetSize, deployment);
  const scaling = getScalingExplanation(datasetSize, deployment);
  const metrics = getMetrics(datasetSize, deployment);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Production AI Simulation" }]} />

      <div className="mt-6 mb-8">
        <h1 className="text-3xl font-bold">Production AI Simulation</h1>
        <p className="mt-2 text-muted-foreground">
          Configure an AI system and see the generated architecture, scaling
          strategy, and cost analysis.
        </p>
      </div>

      {/* Configuration */}
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Cpu className="h-4 w-4" /> Problem Type
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {problems.map((p) => (
              <button
                key={p.value}
                onClick={() => { setProblem(p.value); setGenerated(false); }}
                className={`w-full rounded-md border p-2 text-left text-sm transition-all ${
                  problem === p.value
                    ? "border-primary bg-primary/10 font-medium"
                    : "hover:bg-accent"
                }`}
              >
                {p.label}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Database className="h-4 w-4" /> Dataset Size
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {datasetSizes.map((d) => (
              <button
                key={d.value}
                onClick={() => { setDatasetSize(d.value); setGenerated(false); }}
                className={`w-full rounded-md border p-2 text-left text-sm transition-all ${
                  datasetSize === d.value
                    ? "border-primary bg-primary/10 font-medium"
                    : "hover:bg-accent"
                }`}
              >
                {d.label} <span className="text-xs text-muted-foreground">({d.desc})</span>
              </button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Rocket className="h-4 w-4" /> Deployment Style
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {deployments.map((d) => (
              <button
                key={d.value}
                onClick={() => { setDeployment(d.value); setGenerated(false); }}
                className={`w-full rounded-md border p-2 text-left text-sm transition-all ${
                  deployment === d.value
                    ? "border-primary bg-primary/10 font-medium"
                    : "hover:bg-accent"
                }`}
              >
                {d.label} <span className="text-xs text-muted-foreground">({d.desc})</span>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="mb-8 flex justify-center">
        <Button size="lg" onClick={() => setGenerated(true)}>
          <BarChart3 className="mr-2 h-4 w-4" />
          Generate Architecture
        </Button>
      </div>

      {/* Results */}
      {generated && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Architecture</CardTitle>
            </CardHeader>
            <CardContent>
              <MermaidRenderer chart={diagram} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Scaling Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {scaling}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monitoring Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {metrics.map((m) => (
                  <div key={m.name} className="rounded-lg border p-3">
                    <p className="text-xs text-muted-foreground">{m.name}</p>
                    <p className="text-lg font-bold">{m.value}</p>
                    <Badge
                      variant={m.status === "healthy" ? "default" : "secondary"}
                      className={`text-[10px] ${
                        m.status === "healthy"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : "bg-yellow-500/10 text-yellow-600"
                      }`}
                    >
                      {m.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
