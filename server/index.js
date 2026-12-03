require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 4000);
const CASHFREE_ENV =
  (process.env.CASHFREE_ENV || 'SANDBOX').toUpperCase() === 'PRODUCTION'
    ? 'PRODUCTION'
    : 'SANDBOX';

const CASHFREE_BASE_URL =
  CASHFREE_ENV === 'PRODUCTION'
    ? 'https://api.cashfree.com/pg'
    : 'https://sandbox.cashfree.com/pg';

const CASHFREE_APP_ID = process.env.CASHFREE_APP_ID || '';
const CASHFREE_SECRET_KEY = process.env.CASHFREE_SECRET_KEY || '';

function cashfreeHeaders() {
  return {
    'Content-Type': 'application/json',
    'x-api-version': '2023-08-01',
    'x-client-id': CASHFREE_APP_ID,
    'x-client-secret': CASHFREE_SECRET_KEY,
  };
}

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    environment: CASHFREE_ENV,
    configured: Boolean(CASHFREE_APP_ID && CASHFREE_SECRET_KEY),
  });
});

app.post('/api/cashfree/create-order', async (req, res) => {
  if (!CASHFREE_APP_ID || !CASHFREE_SECRET_KEY) {
    return res.status(500).json({
      error: 'CASHFREE_APP_ID or CASHFREE_SECRET_KEY missing in server/.env',
    });
  }

  const {
    orderId,
    amount,
    customerId = 'sanatan-user-01',
    customerPhone = '9999999999',
    customerEmail = 'care@sanatanastro.ai',
    orderNote = 'Sanatan Astro Order',
  } = req.body || {};

  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ error: 'Valid positive amount is required' });
  }

  const finalOrderId = String(orderId || `ORD-${Date.now()}`);

  try {
    const cfRes = await fetch(`${CASHFREE_BASE_URL}/orders`, {
      method: 'POST',
      headers: cashfreeHeaders(),
      body: JSON.stringify({
        order_id: finalOrderId,
        order_amount: numericAmount,
        order_currency: 'INR',
        order_note: String(orderNote).slice(0, 200),
        customer_details: {
          customer_id: String(customerId),
          customer_phone: String(customerPhone),
          customer_email: String(customerEmail),
        },
      }),
    });

    const data = await cfRes.json();
    if (!cfRes.ok || !data.payment_session_id) {
      return res.status(cfRes.status || 502).json({
        error: data.message || 'Cashfree order creation failed',
        details: data,
      });
    }

    return res.json({
      orderId: data.order_id,
      paymentSessionId: data.payment_session_id,
      environment: CASHFREE_ENV,
    });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error',
    });
  }
});

app.get('/api/cashfree/verify-order/:orderId', async (req, res) => {
  if (!CASHFREE_APP_ID || !CASHFREE_SECRET_KEY) {
    return res.status(500).json({ error: 'Cashfree credentials not configured' });
  }

  const { orderId } = req.params;
  try {
    const cfRes = await fetch(`${CASHFREE_BASE_URL}/orders/${encodeURIComponent(orderId)}`, {
      method: 'GET',
      headers: cashfreeHeaders(),
    });
    const data = await cfRes.json();
    if (!cfRes.ok) {
      return res.status(cfRes.status || 502).json({
        error: data.message || 'Cashfree verify failed',
      });
    }
    return res.json({
      orderId: data.order_id,
      orderStatus: data.order_status,
      paid: data.order_status === 'PAID',
    });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Cashfree server running on http://localhost:${PORT} (${CASHFREE_ENV})`);
});
