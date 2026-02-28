"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
} from "recharts";

interface DataPoint {
  x: number;
  y: number;
}

interface ScatterPlotProps {
  data: DataPoint[];
  regressionLine: DataPoint[] | null;
  onAddPoint?: (point: DataPoint) => void;
}

export function ScatterPlot({ data, regressionLine }: ScatterPlotProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
        Add data points to get started
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
        <XAxis
          dataKey="x"
          type="number"
          name="sqft"
          label={{
            value: "Size (sqft)",
            position: "bottom",
            offset: 0,
            className: "fill-muted-foreground text-xs",
          }}
          tick={{ fontSize: 11 }}
          className="fill-muted-foreground"
          domain={["dataMin - 100", "dataMax + 100"]}
        />
        <YAxis
          dataKey="y"
          type="number"
          name="price"
          label={{
            value: "Price ($K)",
            angle: -90,
            position: "insideLeft",
            className: "fill-muted-foreground text-xs",
          }}
          tick={{ fontSize: 11 }}
          className="fill-muted-foreground"
          domain={["dataMin - 30", "dataMax + 30"]}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(var(--card))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          formatter={(value?: number, name?: string) => [
            name === "x" ? `${value ?? 0} sqft` : `$${value ?? 0}K`,
            name === "x" ? "Size" : "Price",
          ]}
        />
        <Scatter data={data} fill="hsl(var(--primary))" opacity={0.8} r={5} />
        {regressionLine && (
          <Line
            data={regressionLine}
            dataKey="y"
            stroke="hsl(var(--destructive))"
            strokeWidth={2}
            dot={false}
            type="linear"
            legendType="none"
          />
        )}
      </ComposedChart>
    </ResponsiveContainer>
  );
}
