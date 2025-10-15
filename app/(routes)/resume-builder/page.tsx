"use client";

import { Footer } from "@/components/layout/footer";
import { LeftPanel } from "@/components/builder/leftpanel";
import { Navbar } from "@/components/layout/navbar";
import { RightPanel } from "@/components/builder/rightpanel";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useIsMobile } from "@/hooks/use-mobile";
import { defaultData } from "@/lib/defaultdata";
import { CVData } from "@/lib/types";
import { useEffect, useState } from "react";

export default function BuilderPage() {
  const [cvData, setCVData] = useState<CVData>(defaultData);
  const [activeTab, setActiveTab] = useState<string>("edit");
  const isMobile = useIsMobile();

  useEffect(() => {
    const savedData = localStorage.getItem("cv-data");
    if (savedData) {
      try {
        setCVData(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse saved CV data", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cv-data", JSON.stringify(cvData));
  }, [cvData]);

  if (isMobile) {
    return (
      <div className="flex flex-col h-screen">
        <Navbar />
        <Tabs
          defaultValue="edit"
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex-1 flex flex-col overflow-hidden"
        >
          <div className="p-4 border-b bg-white/90 backdrop-blur-md sticky top-0 z-10 shadow-sm">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="edit">Edit</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent
            value="edit"
            className="flex-1 overflow-y-auto no-scrollbar"
          >
            <LeftPanel data={cvData} onChange={setCVData} />
          </TabsContent>

          <TabsContent
            value="preview"
            className="flex-1 overflow-y-auto no-scrollbar"
          >
            <RightPanel data={cvData} />
          </TabsContent>
        </Tabs>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <ResizablePanelGroup
        direction="horizontal"
        className="flex-1 overflow-hidden"
      >
        <ResizablePanel defaultSize={37.5} minSize={30} maxSize={50}>
          <div className="h-full overflow-y-auto no-scrollbar">
            <LeftPanel data={cvData} onChange={setCVData} />
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel defaultSize={62.5}>
          <div className="h-full overflow-y-auto no-scrollbar">
            <RightPanel data={cvData} />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
      <Footer />
    </div>
  );
}
