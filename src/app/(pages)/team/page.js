import { Team } from "@/sections";
import { pageSeo, pageMetadata } from "@/content/seo";

export const metadata = pageMetadata(pageSeo.team);

export default function Page() {
  return (
    <>
      <Team />
    </>
  );
}
