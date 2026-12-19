import React from "react";
import ResourceCatalog from "./ResourceCatalog";
import { skillSections } from "./skillCatalog";

export default function SkillCategoryGrid({ type }: { type?: string }) {
  return <ResourceCatalog label="Skills" home="/docs/skills/intro" sections={skillSections} category={type} />;
}
