import { Quotation } from "@/sections";
import { pageSeo, pageMetadata } from "@/content/seo";

export const metadata = pageMetadata(pageSeo.quotation);

export default function Page() {
  return <Quotation />;
}
