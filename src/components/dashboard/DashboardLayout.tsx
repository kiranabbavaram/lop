import React, { useState } from "react";
import WidgetSection from "./WidgetSection";
import AddWidgetModal from "./AddWidgetModal";
import { Clock } from "lucide-react";
import { Button } from "../ui/button";

// Define types for our data structure
interface Widget {
  id: string;
  title: string;
  type: "donut" | "bar" | "text" | "graph";
  data?: any;
}

interface Category {
  id: string;
  title: string;
  widgets: Widget[];
}

interface DashboardLayoutProps {
  initialCategories?: Category[];
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  initialCategories = [],
}) => {
  // Default data if none provided
  const defaultCategories: Category[] = [
    {
      id: "cspm",
      title: "CSPM Executive Dashboard",
      widgets: [
        {
          id: "cloud-accounts",
          title: "Cloud Accounts",
          type: "donut",
          data: {
            total: 2,
            segments: [
              { label: "Connected", value: 1, color: "blue" },
              { label: "Not Connected", value: 1, color: "gray" },
            ],
          },
        },
        {
          id: "cloud-risk",
          title: "Cloud Account Risk Assessment",
          type: "donut",
          data: {
            total: 9659,
            segments: [
              { label: "Failed", value: 1689, color: "red" },
              { label: "Warning", value: 681, color: "yellow" },
              { label: "Not available", value: 36, color: "gray" },
              { label: "Passed", value: 7253, color: "green" },
            ],
          },
        },
      ],
    },
    {
      id: "cwpp",
      title: "CWPP Dashboard:",
      widgets: [
        {
          id: "namespace-alerts",
          title: "Top 5 Namespace Specific Alerts",
          type: "graph",
          data: { status: "no-data" },
        },
        {
          id: "workload-alerts",
          title: "Workload Alerts",
          type: "graph",
          data: { status: "no-data" },
        },
      ],
    },
    {
      id: "registry",
      title: "Registry Scan",
      widgets: [
        {
          id: "image-risk",
          title: "Image Risk Assessment",
          type: "bar",
          data: {
            total: 1470,
            label: "Total Vulnerabilities",
            segments: [
              { label: "Critical", value: 9, color: "darkred" },
              { label: "High", value: 160, color: "red" },
            ],
          },
        },
        {
          id: "image-security",
          title: "Image Security Issues",
          type: "bar",
          data: {
            total: 2,
            label: "Total Images",
            segments: [
              { label: "Critical", value: 2, color: "darkred" },
              { label: "High", value: 2, color: "red" },
            ],
          },
        },
      ],
    },
  ];

  // State for categories and widgets
  const [categories, setCategories] = useState<Category[]>(
    initialCategories.length > 0 ? initialCategories : defaultCategories,
  );
  const [isAddWidgetModalOpen, setIsAddWidgetModalOpen] = useState(false);

  // Function to add widgets to categories
  const addWidgets = (categoryId: string, widgetsToAdd: Widget[]) => {
    setCategories((prevCategories) => {
      return prevCategories.map((category) => {
        if (category.id === categoryId) {
          // Filter out any widgets that already exist in this category
          const newWidgets = widgetsToAdd.filter(
            (widget) =>
              !category.widgets.some(
                (existingWidget) => existingWidget.id === widget.id,
              ),
          );

          return {
            ...category,
            widgets: [...category.widgets, ...newWidgets],
          };
        }
        return category;
      });
    });
  };

  // Function to remove a widget from a category
  const removeWidget = (categoryId: string, widgetId: string) => {
    setCategories((prevCategories) => {
      return prevCategories.map((category) => {
        if (category.id === categoryId) {
          return {
            ...category,
            widgets: category.widgets.filter(
              (widget) => widget.id !== widgetId,
            ),
          };
        }
        return category;
      });
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">CNAPP Dashboard</h1>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setIsAddWidgetModalOpen(true)}
              className="flex items-center gap-2"
            >
              <span>Add Widget</span>
              <span className="text-lg">+</span>
            </Button>
            <Button variant="outline" className="p-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"></path>
              </svg>
            </Button>
            <div className="relative">
              <Button variant="outline" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Last 2 days</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6"></path>
                </svg>
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-8">
          {categories.map((category) => (
            <WidgetSection
              key={category.id}
              title={category.title}
              widgets={category.widgets}
              onRemoveWidget={(widgetId) => removeWidget(category.id, widgetId)}
            />
          ))}
        </div>
      </div>

      {/* Add Widget Modal */}
      <AddWidgetModal
        isOpen={isAddWidgetModalOpen}
        onClose={() => setIsAddWidgetModalOpen(false)}
        categories={categories}
        onAddWidgets={addWidgets}
      />
    </div>
  );
};

export default DashboardLayout;
