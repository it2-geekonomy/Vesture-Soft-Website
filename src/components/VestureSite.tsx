"use client";

import { useLayoutEffect } from "react";
import { siteHtml } from "@/content/site-html";
import { siteScript } from "@/content/site-script";

const initialHtml = siteHtml.replace(
  '<div class="page" data-page="">',
  '<div class="page on" data-page="">',
);

export function VestureSite() {
  useLayoutEffect(() => {
    const root = document.getElementById("vesture-root");
    if (root) {
      root.innerHTML = siteHtml;
    }

    document.getElementById("vesture-script")?.remove();

    const script = document.createElement("script");
    script.id = "vesture-script";
    script.textContent = `(function(){\n${siteScript}\n})();`;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div
      id="vesture-root"
      style={{ display: "contents" }}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: initialHtml }}
    />
  );
}
