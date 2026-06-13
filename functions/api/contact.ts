export interface Env {
  SLACK_WEBHOOK_URL: string;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400, headers: { ...CORS, 'Content-Type': 'application/json' }
    });
  }

  const { name, company, email, phone, message } = body;

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'name, email, message required' }), {
      status: 422, headers: { ...CORS, 'Content-Type': 'application/json' }
    });
  }

  if (!env.SLACK_WEBHOOK_URL) {
    return new Response(JSON.stringify({ error: 'Webhook not configured' }), {
      status: 503, headers: { ...CORS, 'Content-Type': 'application/json' }
    });
  }

  const kst = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' });

  const slack = await fetch(env.SLACK_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      blocks: [
        {
          type: 'header',
          text: { type: 'plain_text', text: '📩 새 문의 — 45CM.COM' }
        },
        {
          type: 'section',
          fields: [
            { type: 'mrkdwn', text: `*이름*\n${name}` },
            { type: 'mrkdwn', text: `*회사*\n${company || '—'}` },
            { type: 'mrkdwn', text: `*이메일*\n${email}` },
            { type: 'mrkdwn', text: `*연락처*\n${phone || '—'}` },
          ]
        },
        {
          type: 'section',
          text: { type: 'mrkdwn', text: `*문의내용*\n${message}` }
        },
        {
          type: 'context',
          elements: [{ type: 'mrkdwn', text: `접수시간: ${kst}` }]
        }
      ]
    })
  });

  if (!slack.ok) {
    return new Response(JSON.stringify({ error: 'Slack delivery failed' }), {
      status: 502, headers: { ...CORS, 'Content-Type': 'application/json' }
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200, headers: { ...CORS, 'Content-Type': 'application/json' }
  });
};

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, { headers: CORS });
};
