// Temporary maintenance mode. Remove this file to restore the site.
export function middleware() {
  return new Response(`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Under Construction</title>
<style>body{margin:0;display:grid;place-items:center;min-height:100vh;min-height:100svh;background:white;color:#181818;font:500 clamp(20px,5vw,36px) system-ui,sans-serif}</style>
</head><body>Under Construction</body></html>`, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": "86400",
    },
  });
}

export const config = { matcher: "/:path*" };
