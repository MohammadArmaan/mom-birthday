import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Happy Birthday Mummy", short_name: "Mummy 💗", description: "A birthday card for Mummy.", start_url: "/", display: "standalone", background_color: "#26091a", theme_color: "#26091a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
