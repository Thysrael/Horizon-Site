import { getCommunityStats, getContributors, getSources } from "@/app/lib/data";
import { cacheDirectory } from "@/app/lib/directoryCache";

const getHome = cacheDirectory("home", async () => {
  const [sources, contributors, stats] = await Promise.all([
    getSources(), getContributors(), getCommunityStats(),
  ]);
  return { sources, contributors, stats };
});

export async function GET() {
  try {
    return Response.json(await getHome());
  } catch (error) {
    console.error("Community data unavailable:", error);
    return Response.json({ error: "Community data unavailable" }, { status: 503 });
  }
}
