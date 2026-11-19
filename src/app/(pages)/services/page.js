import { Services } from "@/sections";
import { pageSeo, pageMetadata, servicesJsonLd } from "@/content/seo";
import JsonLd from "@/components/jsonLd";

export const metadata = pageMetadata(pageSeo.services);

export default function Page() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <Services Heading="h1" />
    </>
  );
}
