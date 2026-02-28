"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, RotateCcw, Plus, Trash2 } from "lucide-react";
import { ScatterPlot } from "./scatter-plot";
import { LossCurve } from "./loss-curve";

interface DataPoint {
  x: number;
  y: number;
}

const DEFAULT_DATA: DataPoint[] = [
  { x: 800, y: 150 },
  { x: 1000, y: 180 },
  { x: 1200, y: 210 },
  { x: 1350, y: 240 },
  { x: 1500, y: 265 },
  { x: 1650, y: 290 },
  { x: 1800, y: 320 },
  { x: 2000, y: 350 },
  { x: 2200, y: 380 },
  { x: 2500, y: 420 },
];

export default function LinearRegressionDemo() {
  const [data, setData] = useState<DataPoint[]>(DEFAULT_DATA);
  const [regressionLine, setRegressionLine] = useState<DataPoint[] | null>(null);
  const [lossHistory, setLossHistory] = useState<number[]>([]);
  const [isTraining, setIsTraining] = useState(false);
  const [learningRate, setLearningRate] = useState(0.01);
  const [epochs, setEpochs] = useState(100);
  const [modelParams, setModelParams] = useState<{ slope: number; intercept: number } | null>(null);
  const modelRef = useRef<tf.Sequential | null>(null);

  // Cleanup TF model on unmount
  useEffect(() => {
    return () => {
      if (modelRef.current) {
        modelRef.current.dispose();
      }
    };
  }, []);

  const trainModel = useCallback(async () => {
    if (data.length < 2) return;
    setIsTraining(true);
    setLossHistory([]);
    setRegressionLine(null);

    // Dispose previous model
    if (modelRef.current) {
      modelRef.current.dispose();
    }

    // Normalize data for better training
    const xs = data.map((d) => d.x);
    const ys = data.map((d) => d.y);
    const xMin = Math.min(...xs);
    const xMax = Math.max(...xs);
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    const xRange = xMax - xMin || 1;
    const yRange = yMax - yMin || 1;

    const xsNorm = xs.map((x) => (x - xMin) / xRange);
    const ysNorm = ys.map((y) => (y - yMin) / yRange);

    const xsTensor = tf.tensor2d(xsNorm, [xsNorm.length, 1]);
    const ysTensor = tf.tensor2d(ysNorm, [ysNorm.length, 1]);

    // Create model: single dense layer = linear regression
    const model = tf.sequential();
    model.add(tf.layers.dense({ units: 1, inputShape: [1] }));
    model.compile({
      optimizer: tf.train.sgd(learningRate),
      loss: "meanSquaredError",
    });
    modelRef.current = model;

    const losses: number[] = [];

    // Train
    await model.fit(xsTensor, ysTensor, {
      epochs,
      callbacks: {
        onEpochEnd: (_epoch, logs) => {
          if (logs?.loss !== undefined) {
            losses.push(logs.loss);
            setLossHistory([...losses]);
          }
        },
      },
    });

    // Generate regression line
    const lineXs = Array.from({ length: 50 }, (_, i) => i / 49);
    const lineXsTensor = tf.tensor2d(lineXs, [lineXs.length, 1]);
    const predictions = model.predict(lineXsTensor) as tf.Tensor;
    const predValues = await predictions.data();

    const line: DataPoint[] = lineXs.map((xNorm, i) => ({
      x: xNorm * xRange + xMin,
      y: predValues[i] * yRange + yMin,
    }));
    setRegressionLine(line);

    // Extract model parameters (denormalized)
    const weights = model.getWeights();
    const slopeNorm = (await weights[0].data())[0];
    const interceptNorm = (await weights[1].data())[0];
    const slope = (slopeNorm * yRange) / xRange;
    const intercept = interceptNorm * yRange + yMin - slope * xMin;
    setModelParams({ slope, intercept });

    // Cleanup tensors
    xsTensor.dispose();
    ysTensor.dispose();
    lineXsTensor.dispose();
    predictions.dispose();

    setIsTraining(false);
  }, [data, learningRate, epochs]);

  const addRandomPoint = () => {
    const x = Math.round(800 + Math.random() * 1700);
    // Roughly follow the linear pattern with some noise
    const y = Math.round(100 + x * 0.17 + (Math.random() - 0.5) * 60);
    setData((prev) => [...prev, { x, y }]);
  };

  const reset = () => {
    setData(DEFAULT_DATA);
    setRegressionLine(null);
    setLossHistory([]);
    setModelParams(null);
    if (modelRef.current) {
      modelRef.current.dispose();
      modelRef.current = null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Info banner */}
      <Card className="border-blue-500/20 bg-blue-500/5">
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">How it works:</strong> Click
            &quot;Train Model&quot; to run gradient descent on your data using TensorFlow.js.
            The model learns the best-fit line by minimizing the mean squared error
            between predictions and actual values. Watch the loss decrease in real-time!
          </p>
        </CardContent>
      </Card>

      {/* Controls */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <Button onClick={trainModel} disabled={isTraining || data.length < 2}>
            <Play className="mr-1.5 h-4 w-4" />
            {isTraining ? "Training..." : "Train Model"}
          </Button>
          <Button variant="outline" onClick={addRandomPoint}>
            <Plus className="mr-1.5 h-4 w-4" />
            Add Point
          </Button>
          <Button variant="outline" onClick={reset}>
            <RotateCcw className="mr-1.5 h-4 w-4" />
            Reset
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setData([])}
            disabled={data.length === 0}
          >
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Clear Data
          </Button>

          <div className="flex items-center gap-2 ml-auto">
            <label className="text-xs text-muted-foreground">LR:</label>
            <select
              value={learningRate}
              onChange={(e) => setLearningRate(Number(e.target.value))}
              className="h-8 rounded border bg-background px-2 text-xs"
            >
              <option value={0.001}>0.001</option>
              <option value={0.01}>0.01</option>
              <option value={0.05}>0.05</option>
              <option value={0.1}>0.1</option>
            </select>
            <label className="text-xs text-muted-foreground">Epochs:</label>
            <select
              value={epochs}
              onChange={(e) => setEpochs(Number(e.target.value))}
              className="h-8 rounded border bg-background px-2 text-xs"
            >
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
              <option value={500}>500</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">
              Data & Regression Line
              <Badge variant="secondary" className="ml-2 text-[10px]">
                {data.length} points
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScatterPlot
              data={data}
              regressionLine={regressionLine}
              onAddPoint={(point) => setData((prev) => [...prev, point])}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Training Loss</CardTitle>
          </CardHeader>
          <CardContent>
            <LossCurve losses={lossHistory} />
          </CardContent>
        </Card>
      </div>

      {/* Model Results */}
      {modelParams && (
        <Card className="border-emerald-500/20 bg-emerald-500/5">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">Learned Model</h3>
            <p className="text-sm font-mono text-muted-foreground">
              price = {modelParams.slope.toFixed(4)} × sqft +{" "}
              {modelParams.intercept.toFixed(1)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Interpretation: For every additional square foot, the predicted
              price increases by ${(modelParams.slope * 1000).toFixed(0)}.
              {lossHistory.length > 0 && (
                <>
                  {" "}
                  Final loss:{" "}
                  {lossHistory[lossHistory.length - 1].toFixed(6)}.
                </>
              )}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
