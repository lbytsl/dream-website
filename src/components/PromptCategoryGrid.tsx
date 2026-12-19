import React from "react";
import ResourceCatalog from "./ResourceCatalog";
import { promptSections } from "./promptCatalog";

export default function PromptCategoryGrid({ type }: { type?: string }) {
  return <ResourceCatalog label="Prompt" home="/docs/prompt/intro" sections={promptSections} category={type} />;
}
