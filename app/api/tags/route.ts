import { NextResponse } from "next/server";
import { cacheDirectory } from "@/app/lib/directoryCache";
import { prisma } from "@/lib/prisma";
import { normalizeTag, isBlockedTag } from "@/app/lib/tags";

const getTagCounts = cacheDirectory("tags", async () => {
  const sources = await prisma.source.findMany({
    where: {
      status: "APPROVED",
    },
    select: {
      tags: true,
    },
  });

  const tagMap = new Map<string, { original: string; count: number }>();

  for (const source of sources) {
    for (const originalTag of source.tags) {
      const normalized = normalizeTag(originalTag);
      if (!normalized) continue;

      const existing = tagMap.get(normalized);
      if (existing) {
        existing.count += 1;
        if (originalTag.length < existing.original.length) {
          existing.original = originalTag;
        }
      } else {
        tagMap.set(normalized, { original: originalTag, count: 1 });
      }
    }
  }

  const tagCounts = Array.from(tagMap.entries())
    .map(([normalized, data]) => ({
      name: data.original,
      normalized,
      count: data.count,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    tags: tagCounts,
    totalSources: sources.length,
  };
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const minCount = parseInt(searchParams.get("minCount") || "1", 10);
    const includeBlocked = searchParams.get("includeBlocked") === "true";
    const limit = parseInt(searchParams.get("limit") || "200", 10);

    const { tags, totalSources } = await getTagCounts();
    const filtered = tags
      .filter(tag => tag.count >= minCount && (includeBlocked || !isBlockedTag(tag.normalized)))
      .slice(0, limit);
    return NextResponse.json({ tags: filtered, total: filtered.length, totalSources });
  } catch (error) {
    console.error("Error fetching tag counts:", error);
    return NextResponse.json(
      { error: "Failed to fetch tag counts" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { query = "", exclude = [] } = body;

    const normalizedQuery = normalizeTag(query);

    const { tags } = await getTagCounts();
    let suggestions = tags
      .filter((tag) => {
        if (isBlockedTag(tag.normalized) || exclude.includes(tag.normalized)) return false;
        if (normalizedQuery) {
          return tag.normalized.includes(normalizedQuery);
        }
        return true;
      })
      .sort((a, b) => {
        if (b.count !== a.count) {
          return b.count - a.count;
        }
        return a.name.localeCompare(b.name);
      });

    suggestions = suggestions.slice(0, 10);

    return NextResponse.json({ suggestions });
  } catch (error) {
    console.error("Error fetching tag suggestions:", error);
    return NextResponse.json(
      { error: "Failed to fetch tag suggestions" },
      { status: 500 }
    );
  }
}
