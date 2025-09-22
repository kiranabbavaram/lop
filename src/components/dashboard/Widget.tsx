import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DonutChartData {
  label: string;
  value: number;
  color: string;
}

interface BarChartData {
  label: string;
  value: number;
  color: string;
}

interface WidgetProps {
  id: string;
  title: string;
  type: "donut" | "bar" | "text" | "empty";
  onRemove?: (id: string) => void;
  donutData?: {
    items: DonutChartData[];
    total: number;
    centerText?: string;
  };
  barData?: {
    items: BarChartData[];
    total?: number;
    totalLabel?: string;
  };
  content?: React.ReactNode;
}

const Widget = ({
  id,
  title,
  type = "text",
  onRemove = () => {},
  donutData = { items: [], total: 0 },
  barData = { items: [] },
  content = "Widget content goes here",
}: WidgetProps) => {
  const renderContent = () => {
    switch (type) {
      case "donut":
        return renderDonutChart();
      case "bar":
        return renderBarChart();
      case "empty":
        return renderEmptyState();
      case "text":
      default:
        return <div className="p-4">{content}</div>;
    }
  };

  const renderDonutChart = () => {
    const size = 180;
    const strokeWidth = 30;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    let startAngle = 0;

    return (
      <div className="flex items-center justify-center p-4">
        <div className="relative" style={{ width: size, height: size }}>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <div className="text-3xl font-bold">
              {donutData.centerText || donutData.total}
            </div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="rotate-[-90deg]"
          >
            {donutData.items.map((item, index) => {
              const percentage =
                donutData.total > 0 ? item.value / donutData.total : 0;
              const strokeDasharray = circumference;
              const strokeDashoffset = circumference * (1 - percentage);

              const currentAngle = startAngle;
              startAngle += percentage * 360;

              return (
                <circle
                  key={index}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="transparent"
                  stroke={item.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  style={{
                    transformOrigin: "center",
                    transform: `rotate(${currentAngle}deg)`,
                  }}
                />
              );
            })}
          </svg>
        </div>
        {donutData.items.length > 0 && (
          <div className="ml-4 space-y-2">
            {donutData.items.map((item, index) => (
              <div key={index} className="flex items-center">
                <div
                  className="w-3 h-3 mr-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">
                  {item.label} ({item.value})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderBarChart = () => {
    const maxValue = Math.max(...barData.items.map((item) => item.value));

    return (
      <div className="p-4">
        {barData.total !== undefined && (
          <div className="mb-4">
            <div className="text-2xl font-bold">{barData.total}</div>
            <div className="text-xs text-muted-foreground">
              {barData.totalLabel || "Total"}
            </div>
          </div>
        )}
        <div className="space-y-4">
          {barData.items.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{item.label}</span>
                <span>({item.value})</span>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(item.value / maxValue) * 100}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderEmptyState = () => {
    return (
      <div className="flex flex-col items-center justify-center p-8 h-48">
        <div className="text-4xl text-gray-300 mb-2">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 3v18h18" />
            <path d="M7 17l3-3 2 2 4-4 3 3" />
          </svg>
        </div>
        <p className="text-muted-foreground text-center">
          No Graph data available!
        </p>
      </div>
    );
  };

  return (
    <Card className="bg-white h-full">
      <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-md font-medium">{title}</CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={() => onRemove(id)}
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">{renderContent()}</CardContent>
    </Card>
  );
};

export default Widget;
