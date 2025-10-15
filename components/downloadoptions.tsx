"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Printer } from "lucide-react";
import { CVData } from "@/lib/types";
import { toast } from "sonner";

interface DownloadOptionsProps {
  cvData: CVData;
}

declare global {
  interface Window {
    html2pdf: any;
  }
}

export function DownloadOptions({ cvData }: DownloadOptionsProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateHtmlContent = (): string => {
    const cvElement = document.querySelector("#cv-preview");
    if (!cvElement) {
      throw new Error("CV preview element not found");
    }

    const cvDocument = cvElement.cloneNode(true) as HTMLElement;
    cvDocument.style.width = "auto";
    const content = cvDocument.outerHTML;

    return `
    <!doctype html>
     <html>
       <head>
         <meta charset="UTF-8" />
         <meta name="viewport" content="width=device-width, initial-scale=1.0" />
         <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
         <style type="text/tailwindcss"></style>
       </head>
       <body style="display: flex;justify-content: center;">
        <div>
          ${content}
        </div>
       </body>
     </html>
     `;
  };

  const exportHtml = () => {
    try {
      setIsGenerating(true);
      const htmlContent = generateHtmlContent();
      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${cvData.basicInfo.name.replace(
        /\s+/g,
        "-"
      )}-${cvData.basicInfo.role.replace(/\s+/g, "-")}-CV.html`;
      document.body.appendChild(a);
      a.click();

      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsGenerating(false);
      }, 100);

      toast.success("CV exported as HTML successfully");
    } catch (error) {
      console.error("Error exporting HTML:", error);
      toast.error("Failed to export HTML");
      setIsGenerating(false);
    }
  };

  const openPrintPreview = () => {
    try {
      setIsGenerating(true);
      const printWindow = window.open("", "_blank");

      if (!printWindow) {
        toast.error("Please allow popups to print your CV");
        setIsGenerating(false);
        return;
      }

      printWindow.document.write(generateHtmlContent());
      printWindow.document.close();

      // Wait for resources to load then print
      printWindow.onload = () => {
        try {
          printWindow.focus();
          printWindow.print();
          setIsGenerating(false);
        } catch (error) {
          console.error("Error during print:", error);
          toast.error("Failed to open print dialog");
          setIsGenerating(false);
        }
      };
    } catch (error) {
      console.error("Error opening print preview:", error);
      toast.error("Failed to generate print preview");
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-sm font-medium flex items-center gap-2">
          <FileText className="h-4 w-4" />
          Download Options
        </h3>
        <p className="text-xs text-muted-foreground">
          Export your CV in different formats for sharing or printing
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          className="flex items-center gap-2 justify-center transition-all hover:bg-slate-100"
          onClick={exportHtml}
          disabled={isGenerating}
        >
          <FileText className="h-4 w-4" />
          <span>Export HTML</span>
        </Button>

        <Button
          variant="outline"
          className="flex items-center gap-2 justify-center transition-all hover:bg-slate-100"
          onClick={openPrintPreview}
          disabled={isGenerating}
        >
          <Printer className="h-4 w-4" />
          <span>Print PDF</span>
        </Button>
      </div>
    </div>
  );
}
