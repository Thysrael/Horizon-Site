import { NextResponse } from "next/server";
import { getCategoryCounts } from "@/app/lib/data";
import { cacheDirectory } from "@/app/lib/directoryCache";

const counts = cacheDirectory("categories", getCategoryCounts);

export async function GET() {
  try {
    return NextResponse.json({ categories: await counts() });
  } catch (error) {
    console.error("Error fetching category counts:", error);
    return NextResponse.json(
      { error: "Failed to fetch category counts" },
      { status: 500 }
    );
  }
}
