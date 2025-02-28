"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface GeneratorProps {
  onGenerate?: (description: string) => void;
}

export default function Generator({ onGenerate }: GeneratorProps) {
  const [description, setDescription] = useState("");

  const handleGenerate = () => {
    if (description.trim()) {
      onGenerate?.(description);
    }
  };

  return (
    <div className="flex w-full max-w-3xl mx-auto gap-4 mb-16 -mt-16">
      <Input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Wallpaper description"
        className="flex-1 rounded-full border-2 border-purple-100"
      />
      <Button
        onClick={handleGenerate}
        className="rounded-full bg-purple-600 px-8 py-6 text-lg"
      >
        Generate
      </Button>
    </div>
  );
}
