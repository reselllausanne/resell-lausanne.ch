import type { APIRoute } from 'astro'

export const GET: APIRoute = () => {
  const allow = import.meta.env.PUBLIC_ALLOW_INDEX === '1'
  return new Response(`User-agent: *\n${allow ? 'Allow: /' : 'Disallow: /'}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
