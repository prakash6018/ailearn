"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface LossCurveProps {
  losses: number[];
}

export function LossCurve({ losses }: LossCurveProps) {
  if (losses.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
        Train the model to see the loss curve
      </div>
    );
  }

  const chartData = losses.map((loss, i) => ({
    epoch: i + 1,
    loss: Number(loss.toFixed(6)),
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData} margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
        <XAxis
          dataKey="epoch"
          label={{
            value: "Epoch",
            position: "bottom",
            offset: 0,
            className: "fill-muted-foreground text-xs",
          }}
          tick={{ fontSize: 11 }}
          className="fill-muted-foreground"
        />
        <YAxis
          label={{
            value: "Loss (MSE)",
            angle: -90,
            position: "insideLeft",
            className: "fill-muted-foreground text-xs",
          }}
          tick={{ fontSize: 11 }}
          className="fill-muted-foreground"
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          formatter={(value: number | undefined) => [(value ?? 0).toFixed(6), "Loss"]}
        />
        <Line
          type="monotone"
          dataKey="loss"
          stroke="hsl(var(--chart-1))"
          strokeWidth={2}
          dot={false}
          animationDuration={0}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
