import NewYearExperience from "@/components/NewYearExperience";
import { siteContent } from "@/data/contenttttt";
import { buildContent } from "@/lib/content";

// All text and photo paths come straight from data/contenttttt.ts.
// Edit that file to personalize the website.
export default function Home() {
  const content = buildContent(siteContent);
  return <NewYearExperience content={content} />;
}
