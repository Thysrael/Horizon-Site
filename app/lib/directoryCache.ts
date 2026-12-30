import { unstable_cache } from "next/cache";

// Only cache public data. Let failures propagate so a failed refresh keeps the last good value.
export const DIRECTORY_TAG = "public-directory";

export function cacheDirectory<Args extends unknown[], Result>(
  key: string,
  load: (...args: Args) => Promise<Result>,
) {
  return unstable_cache(load, [DIRECTORY_TAG, key], {
    revalidate: 1800,
    tags: [DIRECTORY_TAG],
  });
}
