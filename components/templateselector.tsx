"use client";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { TemplateType } from "@/lib/types";
import { templates } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";
import Image from "next/image";

interface TemplateSelectorProps {
  selectedTemplate: TemplateType;
  onChange: (template: TemplateType) => void;
}

export function TemplateSelector({
  selectedTemplate,
  onChange,
}: TemplateSelectorProps) {
  return (
    <RadioGroup
      defaultValue={selectedTemplate}
      value={selectedTemplate}
      onValueChange={(value) => onChange(value as TemplateType)}
      className="grid grid-cols-3 gap-4"
    >
      {(Object.keys(templates) as TemplateType[]).map((templateKey) => {
        const template = templates[templateKey];
        return (
          <div key={templateKey} className="relative animate-fade-in">
            <RadioGroupItem
              value={templateKey}
              id={`template-${templateKey}`}
              className="peer sr-only"
            />
            <Label
              htmlFor={`template-${templateKey}`}
              className={cn(
                "flex flex-col items-center justify-between rounded-md border-2 border-muted p-1 hover:bg-accent hover:text-accent-foreground",
                "peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary",
                "transition-all duration-200 cursor-pointer min-h-[130px]"
              )}
            >
              {template.preview ? (
                <div className="w-full h-20 overflow-hidden rounded-sm mb-2">
                  <Image
                    src={template.preview}
                    alt={template.name}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className={cn(
                    "w-full h-20 rounded-sm mb-2",
                    `bg-templates-${templateKey} bg-opacity-20`
                  )}
                />
              )}
              <span className="text-sm font-medium mt-auto">
                {template.name}
              </span>
              {selectedTemplate === templateKey && (
                <CheckIcon className="absolute top-2 right-2 h-4 w-4 text-primary bg-white rounded-full p-0.5" />
              )}
            </Label>
          </div>
        );
      })}
    </RadioGroup>
  );
}
