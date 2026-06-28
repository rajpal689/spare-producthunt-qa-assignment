import { describe, expect, test } from 'bun:test';
import { graphQLRequest } from './graphqlClient';

type ProductHuntPost = {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  url: string;
  votesCount: number;
  commentsCount: number;
};

type PostsQueryResponse = {
  posts: {
    totalCount: number;
    nodes: ProductHuntPost[];
  };
};

type PostBySlugQueryResponse = {
  post: ProductHuntPost | null;
};

const POSTS_QUERY = `
  query GetPosts($first: Int!) {
    posts(first: $first) {
      totalCount
      nodes {
        id
        name
        slug
        tagline
        url
        votesCount
        commentsCount
      }
    }
  }
`;

const POST_BY_SLUG_QUERY = `
  query GetPostBySlug($slug: String!) {
    post(slug: $slug) {
      id
      name
      slug
      tagline
      url
      votesCount
      commentsCount
    }
  }
`;

const INVALID_QUERY = `
  query InvalidQuery {
    fieldThatDoesNotExist
  }
`;

const tokenAvailable = Boolean(process.env.PRODUCT_HUNT_TOKEN);
const authenticatedTest = tokenAvailable ? test : test.skip;

describe('Product Hunt GraphQL API', () => {
  test('API rejects or returns errors when token is not provided', async () => {
    const result = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 1 },
      token: '',
    });

    const isRejectedOrErrored =
      [401, 403].includes(result.status) ||
      Array.isArray(result.body.errors);

    expect(isRejectedOrErrored).toBe(true);
  });

  authenticatedTest('Posts query returns successful response', async () => {
    const result = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 3 },
    });

    expect(result.status).toBe(200);
    expect(result.body.errors).toBeUndefined();
    expect(result.body.data).toBeDefined();
    expect(result.body.data?.posts.nodes.length).toBeGreaterThan(0);
  });

  authenticatedTest('Posts query returns required product fields', async () => {
    const result = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 3 },
    });

    const firstPost = result.body.data?.posts.nodes[0];

    expect(firstPost?.id).toBeTruthy();
    expect(firstPost?.name).toBeTruthy();
    expect(firstPost?.slug).toBeTruthy();
    expect(firstPost?.tagline).toBeTruthy();
    expect(firstPost?.url).toContain('producthunt.com');
  });

  authenticatedTest('Post count and engagement fields return valid numbers', async () => {
    const result = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 1 },
    });

    const firstPost = result.body.data?.posts.nodes[0];

    expect(typeof result.body.data?.posts.totalCount).toBe('number');
    expect(typeof firstPost?.votesCount).toBe('number');
    expect(typeof firstPost?.commentsCount).toBe('number');

    expect(result.body.data?.posts.totalCount).toBeGreaterThanOrEqual(0);
    expect(firstPost?.votesCount).toBeGreaterThanOrEqual(0);
    expect(firstPost?.commentsCount).toBeGreaterThanOrEqual(0);
  });

  authenticatedTest('Post can be fetched by slug from posts response', async () => {
    const postsResult = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 1 },
    });

    const slug = postsResult.body.data?.posts.nodes[0].slug;

    expect(slug).toBeTruthy();

    const postResult = await graphQLRequest<PostBySlugQueryResponse>({
      query: POST_BY_SLUG_QUERY,
      variables: { slug },
    });

    expect(postResult.status).toBe(200);
    expect(postResult.body.errors).toBeUndefined();
    expect(postResult.body.data?.post?.slug).toBe(slug);
  });

  authenticatedTest('Invalid product slug is handled safely', async () => {
    const result = await graphQLRequest<PostBySlugQueryResponse>({
      query: POST_BY_SLUG_QUERY,
      variables: {
        slug: 'invalid-product-slug-qa-test-123456789',
      },
    });

    const handledSafely =
      result.status === 200 &&
      (result.body.data?.post === null || Array.isArray(result.body.errors));

    expect(handledSafely).toBe(true);
  });

  authenticatedTest('Invalid GraphQL query returns errors', async () => {
    const result = await graphQLRequest<unknown>({
      query: INVALID_QUERY,
    });

    expect(result.status).toBe(200);
    expect(Array.isArray(result.body.errors)).toBe(true);
  });

  authenticatedTest('Public API response does not expose obvious sensitive fields', async () => {
    const result = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 1 },
    });

    const responseText = JSON.stringify(result.body).toLowerCase();

    expect(responseText).not.toContain('password');
    expect(responseText).not.toContain('secret');
    expect(responseText).not.toContain('access_token');
    expect(responseText).not.toContain('private_key');
    expect(responseText).not.toContain('session');
  });

  authenticatedTest('Posts API responds within smoke-test threshold', async () => {
    const result = await graphQLRequest<PostsQueryResponse>({
      query: POSTS_QUERY,
      variables: { first: 1 },
    });

    expect(result.status).toBe(200);
    expect(result.durationMs).toBeLessThan(5000);
  });
});