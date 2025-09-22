import React from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "../ui/button";
import Widget from "./Widget";

interface WidgetData {
  id: string;
  title: string;
  type: "donut" | "bar" | "text" | "empty";
  category?: string;
}

interface WidgetSectionProps {
  title: string;
  widgets?: WidgetData[];
  onAddWidget?: () => void;
  onRemoveWidget?: (widgetId: string) => void;
}

const WidgetSection: React.FC<WidgetSectionProps> = ({
  title = "Section Title",
  widgets = [],
  onAddWidget = () => {},
  onRemoveWidget = () => {},
}) => {
  // Generate mock data based on widget type and id
  const generateMockData = (widget: WidgetData) => {
    switch (widget.id) {
      case "cloud-accounts":
        return {
          donutData: {
            items: [
              { label: "Connected", value: 2, color: "#3b82f6" },
              { label: "Not Connected", value: 2, color: "#e5e7eb" },
            ],
            total: 4,
            centerText: "4",
          },
        };
      case "cloud-account-risk":
        return {
          donutData: {
            items: [
              { label: "Failed", value: 1689, color: "#ef4444" },
              { label: "Warning", value: 681, color: "#f59e0b" },
              { label: "Not available", value: 36, color: "#9ca3af" },
              { label: "Passed", value: 7253, color: "#10b981" },
            ],
            total: 9659,
            centerText: "9659",
          },
        };
      case "image-risk":
        return {
          barData: {
            items: [
              { label: "Critical", value: 9, color: "#7f1d1d" },
              { label: "High", value: 150, color: "#ef4444" },
              { label: "Medium", value: 500, color: "#f59e0b" },
              { label: "Low", value: 811, color: "#84cc16" },
            ],
            total: 1470,
            totalLabel: "Total Vulnerabilities",
          },
        };
      case "image-security":
        return {
          barData: {
            items: [
              { label: "Critical", value: 2, color: "#7f1d1d" },
              { label: "High", value: 2, color: "#ef4444" },
            ],
            total: 2,
            totalLabel: "Total Images",
          },
        };
      case "compliance-overview":
        return {
          barData: {
            items: [
              { label: "SOC 2", value: 85, color: "#10b981" },
              { label: "PCI DSS", value: 92, color: "#3b82f6" },
              { label: "HIPAA", value: 78, color: "#f59e0b" },
              { label: "GDPR", value: 95, color: "#8b5cf6" },
            ],
            total: 350,
            totalLabel: "Compliance Score",
          },
        };
      case "security-events":
        return {
          barData: {
            items: [
              { label: "Malware Detected", value: 12, color: "#ef4444" },
              { label: "Suspicious Activity", value: 8, color: "#f59e0b" },
              { label: "Policy Violations", value: 15, color: "#8b5cf6" },
            ],
            total: 35,
            totalLabel: "Security Events",
          },
        };
      case "ticket-resolution":
        return {
          barData: {
            items: [
              { label: "< 1 hour", value: 45, color: "#10b981" },
              { label: "1-4 hours", value: 32, color: "#3b82f6" },
              { label: "4-24 hours", value: 18, color: "#f59e0b" },
              { label: "> 24 hours", value: 5, color: "#ef4444" },
            ],
            total: 100,
            totalLabel: "Tickets Resolved",
          },
        };
      case "ticket-status":
        return {
          donutData: {
            items: [
              { label: "Open", value: 25, color: "#ef4444" },
              { label: "In Progress", value: 40, color: "#f59e0b" },
              { label: "Resolved", value: 85, color: "#10b981" },
              { label: "Closed", value: 150, color: "#6b7280" },
            ],
            total: 300,
            centerText: "300",
          },
        };
      default:
        return {};
    }
  };

  return (
    <div className="w-full mb-8 bg-white">
      <h2 className="text-xl font-semibold mb-4 text-gray-900">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {widgets.map((widget) => {
          const mockData = generateMockData(widget);
          return (
            <Widget
              key={widget.id}
              id={widget.id}
              title={widget.title}
              type={widget.type}
              onRemove={onRemoveWidget}
              {...mockData}
            />
          );
        })}
        <div
          className="border border-dashed border-gray-300 rounded-xl flex items-center justify-center h-[300px] bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={onAddWidget}
        >
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-2 h-auto py-6 text-gray-600 hover:text-gray-800"
          >
            <PlusIcon className="h-8 w-8" />
            <span>Add Widget</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WidgetSection;
