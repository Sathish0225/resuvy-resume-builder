/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef, useState } from "react";
import { BasicInfo } from "@/components/sections/basicinfo";
import { Button } from "../ui/button";
import { FileJson, Palette, SlidersHorizontal, Upload } from "lucide-react";
import { readJSONFile, downloadJSON } from "@/lib/utils";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { CVData, TemplateType } from "@/lib/types";
import { Summary } from "../sections/summary";
import { Experiences } from "../sections/experiences";
import { Educations } from "../sections/educations";
import { Skills } from "../sections/skills";
import { Projects } from "../sections/projects";
import { GeneralSection } from "../sections/general_section";
import { AddSection } from "../addsection";
import { ConfigurationPanel } from "../configpanel";
import { DownloadOptions } from "../downloadoptions";
import { TemplateSelector } from "../templateselector";

interface LeftPanelProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

type SectionId = Exclude<keyof CVData, "activeTemplate" | "sectionConfig">;

interface Section {
  id: SectionId;
  label: string;
}

export function LeftPanel({ data, onChange }: LeftPanelProps) {
  const [expandedSections, setExpandedSections] = useState<string>("basicInfo");
  const [importKey, setImportKey] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const importedData = await readJSONFile(file);
      onChange(importedData);
      toast.success("CV data imported successfully");

      // Reset the file input
      setImportKey((prev) => prev + 1);
    } catch (error) {
      console.error("Error importing JSON:", error);
      toast.error("Failed to import CV data. Please check the file format.");
    }
  };

  const handleExportJSON = () => {
    downloadJSON(data, "cv-data.json");
    toast.success("CV data exported successfully");
  };

  const handleTemplateChange = (template: TemplateType) => {
    onChange({ ...data, activeTemplate: template });
  };

  const triggerImportDialog = () => {
    fileInputRef.current?.click();
  };

  const sections: Section[] = (Object.keys(data) as string[])
    .filter((key) => key !== "activeTemplate" && key !== "sectionConfig")
    .map((key) => ({
      id: key as SectionId,
      label: key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())
        .trim(),
    }));

  const Components: Record<SectionId, React.FC<any>> = {
    basicInfo: BasicInfo,
    summary: Summary,
    experiences: Experiences,
    education: Educations,
    skills: Skills,
    projects: Projects,
  };

  return (
    <div className="w-full h-full flex flex-col border-r bg-white-50/70 backdrop-blur-sm">
      <div className="p-4 border-b flex justify-between items-center">
        <div>
          <h2 className="text-lg font-medium">Resuvy</h2>
          <p className="text-sm text-muted-foreground">
            Configure your CV content and appearance
          </p>
        </div>
        <div className="relative">
          <Button
            variant="outline"
            className="flex items-center gap-2"
            onClick={triggerImportDialog}
          >
            <Upload className="h-4 w-4" />
            <span>Import</span>
          </Button>
          <input
            ref={fileInputRef}
            key={importKey}
            type="file"
            accept=".json"
            onChange={handleImportJSON}
            className="hidden"
          />
        </div>
      </div>

      <div
        className="flex-1 px-4 py-2 overflow-y-auto no-scrollbar"
        style={{ maxHeight: "calc(100vh - 82px)" }}
      >
        <div className="space-y-4">
          <Accordion
            type="single"
            value={expandedSections}
            onValueChange={setExpandedSections}
            collapsible
            className="space-y-2 mb-2"
          >
            {sections.map((section) => {
              const Component = Components[section.id] ?? GeneralSection;
              return (
                <AccordionItem
                  className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all"
                  key={section.id}
                  value={section.id}
                >
                  <AccordionTrigger className="px-4 py-3 hover:bg-white-100/50 transition-colors">
                    {section.label}
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 px-4 pb-4">
                    <Component
                      data={data[section.id]}
                      onChange={(newData: any) =>
                        onChange({ ...data, [section.id]: newData })
                      }
                    />
                  </AccordionContent>
                </AccordionItem>
              );
            })}

            <div className="w-full flex items-center justify-between">
              <AddSection cvData={data} onChange={onChange} />
              <ConfigurationPanel cvData={data} onChange={onChange} />
            </div>

            <AccordionItem
              value="template"
              className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <AccordionTrigger className="px-4 py-3 hover:bg-white-100/50 transition-colors">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  <span>Template</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 px-4 pb-4">
                <TemplateSelector
                  selectedTemplate={data.activeTemplate}
                  onChange={handleTemplateChange}
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="space-y-4">
            <div className="space-y-2 mb-2 backdrop-blur-sm p-4 rounded-lg border shadow-sm">
              <DownloadOptions cvData={data} />
            </div>

            <div className="space-y-2 mb-2 p-4 bg-white/80 backdrop-blur-sm rounded-lg border shadow-sm">
              <div className="space-y-2">
                <div className="flex flex-col gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" />
                    <h3 className="text-sm font-medium">Export</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Export your CV in JSON format
                  </p>
                </div>

                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2 justify-center"
                  onClick={handleExportJSON}
                >
                  <FileJson className="h-4 w-4" />
                  <span>Export JSON</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
