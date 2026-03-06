import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: "DiscountKit",
      description: "Universal discount primitives for e-commerce platforms",
      customCss: [],
      sidebar: [
        { label: "Getting Started", autogenerate: { directory: "getting-started" } },
      ],
    }),
  ],
  site: "https://discountkit.dev",
});
