// Server-side proxy for محل جملة -> Merchant Ban System status check.
// The service key lives ONLY in the Vercel env var MERCHANT_SERVICE_KEY, never in the browser.
const UPSTREAM = 'https://merchant-ban-system.vercel.app/api/v1/service/merchants/status';
module.exports = async (req, res) => {
  const key = process.env.MERCHANT_SERVICE_KEY;
  if (!key) return res.status(503).json({ ok: false, error: 'مفتاح الخدمة غير مضبوط على السيرفر' });
  const email = req.query.email || '';
  if (!email) return res.status(400).json({ ok: false, error: 'البريد مطلوب' });
  try {
    const r = await fetch(UPSTREAM + '?email=' + encodeURIComponent(email), {
      headers: { 'x-service-key': key },
    });
    const data = await r.json().catch(() => ({}));
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ ok: false, error: 'تعذر الوصول لنظام حظر التجار، حاول لاحقاً' });
  }
};
