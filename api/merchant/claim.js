// Server-side proxy for محل جملة -> Merchant Ban System (merchant-ban-system.vercel.app)
// The service key lives ONLY in the Vercel env var MERCHANT_SERVICE_KEY, never in the browser.
const UPSTREAM = 'https://merchant-ban-system.vercel.app/api/v1/service/merchants/claim';
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const key = process.env.MERCHANT_SERVICE_KEY;
  if (!key) return res.status(503).json({ ok: false, error: 'مفتاح الخدمة غير مضبوط على السيرفر' });
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const r = await fetch(UPSTREAM, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-service-key': key },
      body: JSON.stringify({ ...body, app: 'mahal-jumla' }),
    });
    const data = await r.json().catch(() => ({}));
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'تعذر الوصول لنظام حظر التجار، حاول لاحقاً' });
  }
};
