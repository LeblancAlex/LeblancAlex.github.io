import type { APIRoute } from 'astro';
import tree from '../assets/tree.svg?raw';

export const GET: APIRoute = () =>
	new Response(tree, { headers: { 'Content-Type': 'image/svg+xml' } });
