# Lighthouse, mobile, after (14 Dec 2026, after deploy)

Run with `npx lighthouse@12 <url> --form-factor=mobile` against https://bone-appetit-neon.vercel.app. One run each, so expect a few points of noise.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| / | 84 | 97 | 96 | 100 | 3.2 s | 380 ms | 0 |

Accessibility items flagged on /: Background and foreground colors do not have a sufficient contrast ratio.

| /wholesale | 95 | 100 | 96 | 100 | 3.0 s | 30 ms | 0 |
| /science | 95 | 100 | 96 | 100 | 3.0 s | 20 ms | 0 |
