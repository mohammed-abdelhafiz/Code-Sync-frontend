"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LANGUAGE_CONFIG } from "@/data/problems";
import { Loader2, Play } from "lucide-react";
import Image from "next/image";
import Editor from "@monaco-editor/react";
import { useTheme } from "next-themes";

interface CodeEditorPanelProps {
  code: string;
  onCodeChange: (code: string) => void;
  selectedLang: string;
  onLanguageChange: (language: string) => void;
  onRunCode: () => void;
  isRunning: boolean;
}

export const CodeEditorPanel = ({
  code,
  onCodeChange,
  selectedLang,
  onLanguageChange,
  onRunCode,
  isRunning,
}: CodeEditorPanelProps) => {
  const { resolvedTheme } = useTheme();
  const items = [
    {
      value: "javascript",
      label: "JavaScript",
    },
    {
      value: "python",
      label: "Python",
    },
    {
      value: "java",
      label: "Java",
    },
  ];
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Image
            src={LANGUAGE_CONFIG[selectedLang].icon}
            alt={selectedLang}
            width={28}
            height={28}
            className="rounded-lg"
          />
          <Select
            items={items}
            value={selectedLang}
            onValueChange={(value) => {
              if (value) {
                onLanguageChange(value);
              }
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Languages</SelectLabel>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={onRunCode} disabled={isRunning}>
          {isRunning ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Running...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Run Code
            </>
          )}
        </Button>
      </div>
      <div className="mx-4 flex-1 overflow-hidden rounded-md border border-border">
        <Editor
          height="100%"
          theme={resolvedTheme === "dark" ? "vs-dark" : "vs"}
          language={LANGUAGE_CONFIG[selectedLang].monacoLang}
          value={code}
          onChange={(value) => onCodeChange(value || "")}
          options={{
            fontSize: 16,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            minimap: { enabled: false },
          }}
        />
      </div>
    </div>
  );
};
