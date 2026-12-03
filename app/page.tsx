import { SiteShell } from "@/components/layout/SiteShell";
import { personal } from "@/data/personal";
import { getSiteUrl } from "@/lib/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.role,
    email: personal.email,
    url: getSiteUrl().origin,
    description: personal.seo.description,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteShell />
    </>
  );
}
