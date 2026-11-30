This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Status and handover (2026-11-30)

Admin dashboard for Discount Me (Next.js 16, antd 5, RTK Query). Runs on port 3002 against `NEXT_PUBLIC_API_BASE_URL`. Only `admin` accounts can sign in.

Done in the last pass:
- Login form no longer ships default credentials; refresh-token flow on 401.
- User management uses server pagination, role filter and search; block, approve, reject and free trial actions are real buttons with labels.
- Categories, banners, first responder discounts, earnings, profile and the three settings editors work against the current API.
- Responsive layout with a toggleable sidebar; no sideways scroll at 375 px.
- Uploaded images go through `components/shared/SafeImage.tsx` (placeholder when a file cannot be loaded).
- Fake pages and dead code are removed.

Open:
- Deleting a user from the dashboard, a resend-code button on the verify page, PDF preview for documents on another origin, and the size limit for very large rich-text bodies.
- "Total User" on the overview counts customers only.

End-to-end tests are outside the repo in `../.local-dev` (`npx playwright test --project=dashboard`).
