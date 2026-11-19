import { AboutUs, WhyBuzzard } from "@/sections";
import { pageSeo, pageMetadata } from "@/content/seo";

export const metadata = pageMetadata(pageSeo.about);

export default function Page() {
  return (
    <>
      <AboutUs />
      <WhyBuzzard />
    </>
  );
}
