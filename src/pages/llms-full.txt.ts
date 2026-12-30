import { full } from '../llms.ts';

export const GET = async () => new Response(await full(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
