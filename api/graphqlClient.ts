export type GraphQLError = {
  message: string;
};

export type GraphQLResponse<T> = {
  data?: T;
  errors?: GraphQLError[];
};

type GraphQLRequestOptions = {
  query: string;
  variables?: Record<string, unknown>;
  token?: string;
};

const PRODUCT_HUNT_GRAPHQL_URL = 'https://api.producthunt.com/v2/api/graphql';

export async function graphQLRequest<T>({
  query,
  variables,
  token = process.env.PRODUCT_HUNT_TOKEN,
}: GraphQLRequestOptions): Promise<{
  status: number;
  body: GraphQLResponse<T>;
  rawText: string;
  durationMs: number;
}> {
  const startTime = Date.now();

  const response = await fetch(PRODUCT_HUNT_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const durationMs = Date.now() - startTime;
  const rawText = await response.text();

  let body: GraphQLResponse<T>;

  try {
    body = JSON.parse(rawText) as GraphQLResponse<T>;
  } catch {
    body = {
      errors: [
        {
          message: rawText || 'Non-JSON response received from API',
        },
      ],
    };
  }

  return {
    status: response.status,
    body,
    rawText,
    durationMs,
  };
}