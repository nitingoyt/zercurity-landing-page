import { type QueryParams } from "next-sanity";
import { client as sanityClient } from "./client";

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags,
  isDraftMode,
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
  isDraftMode?: boolean;
}) {
  let sanityClientDraftModeConfig = {};
  if (isDraftMode) {
    const token = process.env.SANITY_API_READ_TOKEN;
    sanityClientDraftModeConfig = {
      token,
      useCdn: false,
      perspective: "previewDrafts",
    };
  }

  return sanityClient.fetch<QueryResponse>(query, params, {
    ...sanityClientDraftModeConfig,
    next: {
      revalidate: isDraftMode || process.env.NODE_ENV === "development" ? 0 : false,
      tags,
    },
  });
}
