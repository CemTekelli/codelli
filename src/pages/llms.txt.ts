import { short } from '../llms.ts';

export const GET = async () => new Response(await short(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
