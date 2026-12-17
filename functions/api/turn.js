// معتز برنت: يولّد بيانات اعتماد TURN قصيرة العمر من Cloudflare (تبقى المفاتيح سرية على الخادم)
export async function onRequestGet({ request, env }) {
  const h = request.headers;
  const same = h.get('Sec-Fetch-Site') === 'same-origin' ||
    /^https:\/\/([a-z0-9-]+\.)?(msu2001\.com|msu2001-site\.pages\.dev)(\/|$)/i.test(h.get('Origin') || h.get('Referer') || '');
  const head = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (!same) return new Response(JSON.stringify({ iceServers: [] }), { status: 403, headers: head });
  if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return new Response(JSON.stringify({ iceServers: [] }), { headers: head });
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl: 3600 })
    });
    if (!r.ok) return new Response(JSON.stringify({ iceServers: [] }), { headers: head });
    const j = await r.json();
    let ice = j.iceServers || [];
    if (!Array.isArray(ice)) ice = [ice];
    // المنفذ 53 تحظره المتصفحات؛ نحذفه لتفادي تأخير الاتصال
    ice = ice.map(s => ({ ...s, urls: [].concat(s.urls).filter(u => !/:53(\?|$)/.test(u)) })).filter(s => s.urls.length);
    return new Response(JSON.stringify({ iceServers: ice }), { headers: head });
  } catch (e) {
    return new Response(JSON.stringify({ iceServers: [] }), { headers: head });
  }
}
