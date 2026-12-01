import { Services } from "@/sections";
import { JsonLd } from "@/components";
import { pageSeo, pageMetadata, servicesJsonLd } from "@/content/seo";

export const metadata = pageMetadata(pageSeo.services);

export default function Page() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      <Services />
    </>
  );
}
