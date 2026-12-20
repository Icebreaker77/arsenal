import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ entries: [] }, null, 2), {
    headers: { 'Content-Type': 'application/ai-catalog+json; charset=utf-8' },
  });
