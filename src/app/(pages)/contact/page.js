import { Contact } from "@/sections";
import { pageSeo, pageMetadata } from "@/content/seo";

export const metadata = pageMetadata(pageSeo.contact);

export default function Page() {
  return (
    <>
      <Contact />
    </>
  );
}
