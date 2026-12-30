export const config = { runtime: 'edge' };

export default function handler(request: Request) {
  return Response.redirect(new URL('/og.svg', request.url), 308);
}
