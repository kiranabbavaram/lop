import React, { useState } from "react";
import { Clock, Plus, RefreshCw, MoreVertical } from "lucide-react";
import { Button } from "./ui/button";
import AddWidgetModal from "./dashboard/AddWidgetModal";
import WidgetSection from "./dashboard/WidgetSection";

// Define widget types and categories
interface Widget {
  id: string;
  title: string;
  type: "donut" | "bar" | "empty" | "text";
  category: "CSPM" | "CWPP" | "Image" | "Ticket";
}

interface Category {
  id: string;
  title: string;
  widgets: Widget[];
}

const Home = () => {
  // State for managing dashboard data
  const [categories, setCategories] = useState<Category[]>([
    {
      id: "cspm-executive",
      title: "CSPM Executive Dashboard",
      widgets: [
        {
          id: "cloud-accounts",
          title: "Cloud Accounts",
          type: "donut",
          category: "CSPM",
        },
        {
          id: "cloud-account-risk",
          title: "Cloud Account Risk Assessment",
          type: "donut",
          category: "CSPM",
        },
      ],
    },
    {
      id: "cwpp-dashboard",
      title: "CWPP Dashboard",
      widgets: [
        {
          id: "namespace-alerts",
          title: "Top 5 Namespace Specific Alerts",
          type: "empty",
          category: "CWPP",
        },
        {
          id: "workload-alerts",
          title: "Workload Alerts",
          type: "empty",
          category: "CWPP",
        },
      ],
    },
    {
      id: "registry-scan",
      title: "Registry Scan",
      widgets: [
        {
          id: "image-risk",
          title: "Image Risk Assessment",
          type: "bar",
          category: "Image",
        },
        {
          id: "image-security",
          title: "Image Security Issues",
          type: "bar",
          category: "Image",
        },
      ],
    },
  ]);

  // State for modal
  const [isAddWidgetModalOpen, setIsAddWidgetModalOpen] = useState(false);

  // Function to add widgets to categories
  const addWidgets = (selectedWidgets: Widget[]) => {
    const updatedCategories = [...categories];

    selectedWidgets.forEach((widget) => {
      // Find the category this widget belongs to
      let categoryIndex = updatedCategories.findIndex((cat) => {
        if (widget.category === "CSPM") return cat.id === "csmp-executive";
        if (widget.category === "CWPP") return cat.id === "cwpp-dashboard";
        if (widget.category === "Image") return cat.id === "registry-scan";
        if (widget.category === "Ticket") return cat.id === "ticket-dashboard";
        return false;
      });

      // Create Ticket category if it doesn't exist and widget is a ticket widget
      if (widget.category === "Ticket" && categoryIndex === -1) {
        updatedCategories.push({
          id: "ticket-dashboard",
          title: "Ticket Dashboard",
          widgets: [],
        });
        categoryIndex = updatedCategories.length - 1;
      }

      // Fix the category matching for CSPM
      if (widget.category === "CSPM" && categoryIndex === -1) {
        categoryIndex = updatedCategories.findIndex(
          (cat) => cat.id === "cspm-executive",
        );
      }

      if (categoryIndex !== -1) {
        // Check if widget already exists in the category
        if (
          !updatedCategories[categoryIndex].widgets.some(
            (w) => w.id === widget.id,
          )
        ) {
          updatedCategories[categoryIndex].widgets.push(widget);
        }
      }
    });

    setCategories(updatedCategories);
    setIsAddWidgetModalOpen(false);
  };

  // Function to remove a widget
  const removeWidget = (categoryId: string, widgetId: string) => {
    const updatedCategories = categories.map((category) => {
      if (category.id === categoryId) {
        return {
          ...category,
          widgets: category.widgets.filter((widget) => widget.id !== widgetId),
        };
      }
      return category;
    });
    setCategories(updatedCategories);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Home</span>
          <span className="text-sm text-gray-500">&gt;</span>
          <span className="text-sm font-medium">Dashboard V2</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search anything..."
              className="pl-8 pr-4 py-1 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 w-64"
            />
            <svg
              className="absolute left-2 top-2 h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <Button variant="outline" size="sm" className="text-gray-500">
            Button
          </Button>
          <Button variant="ghost" size="icon">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </Button>
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
            C
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Dashboard Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-gray-900">CNAPP Dashboard</h1>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAddWidgetModalOpen(true)}
              className="flex items-center"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Widget
            </Button>
            <Button variant="outline" size="icon">
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
            <div className="flex items-center border rounded-md overflow-hidden">
              <Button
                variant="ghost"
                className="flex items-center space-x-1 rounded-none border-r px-3 py-1 h-9"
              >
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">Last 2 days</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-9 rounded-none">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-6">
          {categories.map((category) => (
            <WidgetSection
              key={category.id}
              title={category.title}
              widgets={category.widgets}
              onAddWidget={() => setIsAddWidgetModalOpen(true)}
              onRemoveWidget={(widgetId) => removeWidget(category.id, widgetId)}
            />
          ))}
        </div>
      </main>

      {/* Add Widget Modal */}
      <AddWidgetModal
        open={isAddWidgetModalOpen}
        onOpenChange={setIsAddWidgetModalOpen}
        onAddWidgets={addWidgets}
      />
    </div>
  );
};

export default Home;
