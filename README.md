# 45cm.com

45CM 마케팅/철학 랜딩 페이지. 빌드 없음 — 정적 HTML + Cloudflare Pages Function.

## 구조

```
index.html
functions/api/contact.ts
wrangler.toml
```

## 배포

Production은 Cloudflare Pages **`45cm-marketing`** 프로젝트에 연결되어 있으며 `45cm.com` 커스텀 도메인이 붙어 있습니다.

```bash
npx wrangler pages deploy . --project-name=45cm-marketing
```

Cloudflare Dashboard → Pages → `45cm-marketing` → Settings → Environment Variables:

```
SLACK_WEBHOOK_URL = https://hooks.slack.com/services/...
```

## Repo

Target: **`45cminc/www`** — org admin 권한으로 GitHub에서 생성 필요.

현재 임시 mirror: https://github.com/taiengineering/www
