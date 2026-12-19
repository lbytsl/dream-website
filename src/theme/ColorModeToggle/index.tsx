import React from "react";
import clsx from "clsx";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { useColorMode } from "@docusaurus/theme-common";
import type { Props } from "@theme/ColorModeToggle";
import styles from "./styles.module.css";

export default function ColorModeToggle({ className, buttonClassName, onChange }: Props) {
  const isBrowser = useIsBrowser();
  const { colorMode } = useColorMode();
  const dark = colorMode === "dark";

  return (
    <div className={clsx(className, styles.toggle)}>
      <button type="button" className={clsx(buttonClassName, styles.button)} role="switch"
        aria-label="深色模式" aria-checked={dark} title={dark ? "切换为浅色模式" : "切换为深色模式"}
        disabled={!isBrowser} onClick={() => onChange(dark ? "light" : "dark")}>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.cloud} />
          <span className={styles.stars}>✦ ·</span>
          <span className={styles.orb} />
        </span>
      </button>
    </div>
  );
}
