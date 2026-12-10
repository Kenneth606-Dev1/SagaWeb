import { createFileRoute } from "@tanstack/react-router";

import { Journey } from "@/components/heritage/Journey";

const title = "Hành Trình Di Sản — Traditions Meets Modernity";
const description =
  "Kéo cuộn tranh ngang qua 11 loại hình nghệ thuật truyền thống và 11 nhạc cụ dân tộc Việt Nam, mỗi trạm một MV giao thoa đương đại.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Journey />;
}
