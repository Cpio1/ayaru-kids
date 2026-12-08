import type { DocumentItem, Localized } from "@/config/kindergarten";
import { asset } from "./asset";

export type ResolvedDocument = {
  title: Localized;
  kind: "pdf" | "gdrive" | "mailru" | "link";
  viewUrl: string;
  /** Only set when a direct download really works. */
  downloadUrl?: string;
  external: boolean;
};

function driveId(url: string): string | null {
  const m = url.match(/\/d\/([\w-]{10,})/) ?? url.match(/[?&]id=([\w-]{10,})/);
  return m ? m[1] : null;
}

export function resolveDocument(doc: DocumentItem): ResolvedDocument {
  switch (doc.source) {
    case "local": {
      const href = asset(doc.file);
      return { title: doc.title, kind: "pdf", viewUrl: href, downloadUrl: href, external: false };
    }
    case "gdrive": {
      const id = driveId(doc.url);
      return {
        title: doc.title,
        kind: "gdrive",
        viewUrl: doc.url,
        downloadUrl: id ? `https://drive.google.com/uc?export=download&id=${id}` : undefined,
        external: true,
      };
    }
    case "mailru":
      // Mail.ru Cloud has no stable direct-download link → view only.
      return { title: doc.title, kind: "mailru", viewUrl: doc.url, external: true };
    case "link":
      return { title: doc.title, kind: "link", viewUrl: doc.url, downloadUrl: doc.downloadUrl, external: true };
  }
}
