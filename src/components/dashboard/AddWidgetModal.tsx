import React, { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Widget {
  id: string;
  name: string;
  category: string;
  type: "donut" | "bar" | "text" | "empty";
}

interface AddWidgetModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onAddWidgets?: (widgets: Widget[]) => void;
}

const AddWidgetModal = ({
  open = true,
  onOpenChange,
  onAddWidgets,
}: AddWidgetModalProps) => {
  const [activeTab, setActiveTab] = useState("CSPM");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWidgets, setSelectedWidgets] = useState<string[]>([]);

  // Available widgets data
  const availableWidgets: Widget[] = [
    {
      id: "cloud-accounts",
      name: "Cloud Accounts",
      category: "CSPM",
      type: "donut",
    },
    {
      id: "cloud-account-risk",
      name: "Cloud Account Risk Assessment",
      category: "CSPM",
      type: "donut",
    },
    {
      id: "compliance-overview",
      name: "Compliance Overview",
      category: "CSPM",
      type: "bar",
    },
    {
      id: "namespace-alerts",
      name: "Top 5 Namespace Specific Alerts",
      category: "CWPP",
      type: "empty",
    },
    {
      id: "workload-alerts",
      name: "Workload Alerts",
      category: "CWPP",
      type: "empty",
    },
    {
      id: "security-events",
      name: "Security Events",
      category: "CWPP",
      type: "bar",
    },
    {
      id: "image-risk",
      name: "Image Risk Assessment",
      category: "Image",
      type: "bar",
    },
    {
      id: "image-security",
      name: "Image Security Issues",
      category: "Image",
      type: "bar",
    },
    {
      id: "vulnerability-trends",
      name: "Vulnerability Trends",
      category: "Image",
      type: "empty",
    },
    {
      id: "ticket-overview",
      name: "Ticket Overview",
      category: "Ticket",
      type: "text",
    },
    {
      id: "ticket-resolution",
      name: "Ticket Resolution Time",
      category: "Ticket",
      type: "bar",
    },
    {
      id: "ticket-status",
      name: "Ticket Status Distribution",
      category: "Ticket",
      type: "donut",
    },
  ];

  const filteredWidgets = availableWidgets.filter(
    (widget) =>
      activeTab === widget.category &&
      widget.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleCheckboxChange = (widgetId: string) => {
    setSelectedWidgets((prev) =>
      prev.includes(widgetId)
        ? prev.filter((id) => id !== widgetId)
        : [...prev, widgetId],
    );
  };

  const handleConfirm = () => {
    const selectedWidgetObjects = availableWidgets.filter((widget) =>
      selectedWidgets.includes(widget.id),
    );

    if (onAddWidgets) {
      onAddWidgets(selectedWidgetObjects);
    }

    // Reset state
    setSelectedWidgets([]);
    setSearchQuery("");

    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    // Reset state
    setSelectedWidgets([]);
    setSearchQuery("");

    if (onOpenChange) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white max-w-3xl p-0 overflow-hidden">
        <DialogHeader className="bg-indigo-900 text-white p-4 flex justify-between items-center">
          <DialogTitle className="text-xl font-medium text-white">
            Add Widget
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-indigo-800 h-6 w-6"
            onClick={handleCancel}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="p-6">
          <p className="text-gray-700 mb-6">
            Personalise your dashboard by adding the following widget
          </p>

          <Tabs
            defaultValue="CSPM"
            value={activeTab}
            onValueChange={setActiveTab}
          >
            <TabsList className="w-full mb-6">
              <TabsTrigger value="CSPM" className="px-6 py-2">
                CSPM
              </TabsTrigger>
              <TabsTrigger value="CWPP" className="px-6 py-2">
                CWPP
              </TabsTrigger>
              <TabsTrigger value="Image" className="px-6 py-2">
                Image
              </TabsTrigger>
              <TabsTrigger value="Ticket" className="px-6 py-2">
                Ticket
              </TabsTrigger>
            </TabsList>

            {["CSPM", "CWPP", "Image", "Ticket"].map((category) => (
              <TabsContent key={category} value={category} className="mt-0">
                <Input
                  placeholder="Search widgets..."
                  className="mb-4"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />

                <ScrollArea className="h-64 border rounded-md p-2">
                  <div className="space-y-2">
                    {filteredWidgets.map((widget) => (
                      <div
                        key={widget.id}
                        className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-md"
                      >
                        <Checkbox
                          id={`widget-${widget.id}`}
                          checked={selectedWidgets.includes(widget.id)}
                          onCheckedChange={() =>
                            handleCheckboxChange(widget.id)
                          }
                        />
                        <label
                          htmlFor={`widget-${widget.id}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1"
                        >
                          {widget.name}
                        </label>
                      </div>
                    ))}

                    {filteredWidgets.length === 0 && (
                      <div className="text-center py-4 text-gray-500">
                        No widgets found
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <div className="flex justify-end gap-2 p-4 border-t">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            className="bg-indigo-900 hover:bg-indigo-800"
            disabled={selectedWidgets.length === 0}
          >
            Confirm
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddWidgetModal;
