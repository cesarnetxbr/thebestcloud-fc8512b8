import { useEffect } from "react";
import { formatPageTitle } from "@/config/site";

/** Define o título da aba ("Assunto | SITE_NAME") e, opcionalmente, a meta description. */
export function usePageTitle(subject?: string, description?: string) {
  useEffect(() => {
    document.title = formatPageTitle(subject);
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [subject, description]);
}
