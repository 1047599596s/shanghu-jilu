/* Cloudflare Pages Function: proxy to Apps Script backend (server-side, not blocked in China) */
export async function onRequestPost(context) {
  const body = await context.request.text();
  const res = await fetch("https://script.google.com/macros/s/AKfycbxVgwIQYe3UwKh75YHOLzZiGgDJua-EMzohP1QYjcm7qJtK0m_Z_62DWcKdNqafyD6MmQ/exec", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: body,
    redirect: "follow"
  });
  const text = await res.text();
  return new Response(text, { status: res.status, headers: { "Content-Type": "application/json" } });
}
