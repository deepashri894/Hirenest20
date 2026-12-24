# HireNest

HireNest is a Next.js 14 website. Google Sheets is the persistence layer for candidate submissions and the admin-managed site content; no Supabase project is used.

## Run locally

```powershell
npm install
npm run dev
```

Without an Apps Script deployment URL and token, the public website uses its clearly labelled sample content and submission forms return a setup message.

## Connect your Google Drive spreadsheet

The website writes to Google Sheets through an Apps Script web app attached to your spreadsheet. This avoids creating a Cloud service account or a Google Cloud project.

1. Open your spreadsheet and choose **Extensions → Apps Script**.
2. Replace the editor contents with [`google-apps-script/Code.gs`](./google-apps-script/Code.gs), then save.
3. Select `setupHireNest` and click **Run**. Approve the requested spreadsheet access. In the execution log, copy the token it prints. Run setup only once unless you need to initialize this spreadsheet again. Then select `authorizeFeedbackEmail` and click **Run** to authorize sending feedback edit verification codes from the Apps Script Google account.
4. Choose **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy and authorize if prompted. Copy the web app URL ending in `/exec`.
   If you update `Code.gs` later, open **Deploy → Manage deployments**, edit the existing deployment, select **New version**, and deploy it. The URL stays the same.
5. In the project-root `.env.local`, add the web app URL and token:

   ```env
   GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/your_deployment_id/exec
   GOOGLE_APPS_SCRIPT_TOKEN=paste_the_token_logged_by_setupHireNest
   ```

6. Add the admin login settings to `.env.local`. Use a strong, unique password and a long random session secret:

   ```env
   ADMIN_EMAIL=your-admin-email@example.com
   ADMIN_PASSWORD=your-strong-password
   ADMIN_SESSION_SECRET=your-long-random-secret
   ```

7. Restart the Next.js server. The app creates these tabs and their headers on first use: `applications`, `enquiries`, `jobs`, `internships`, `countries`, `testimonials`, and `site_content`.
8. Open `/admin` to review submissions and manage listings. Contact, internship and international placement enquiries are appended to the `enquiries` tab; job applications are saved once in `applications` and are also included in the Enquiries inbox.

The Apps Script URL is publicly reachable, but write operations require the secret token. Keep the token in `.env.local` only; do not prefix it with `NEXT_PUBLIC_`, commit it, or send it to the browser. The Apps Script runs as your Google account and writes to the spreadsheet it was attached to. The first request using the updated script appends the `source` column to an existing applications tab and `internal_notes` columns to both submission tabs, preserving existing records.

Feedback submissions include an email address to prevent duplicate submissions. Users verify ownership of that address with an emailed code before editing their feedback. The Apps Script sends these codes from its Google account, with a 10-minute expiry, attempt limits and sending rate limits. Redeploy the updated `google-apps-script/Code.gs` as a new web app version before deploying website changes; the feedback email is added as a new column to the existing `testimonials` tab.

The admin API uses an HTTP-only, signed session cookie. Apps Script credentials are only used by server-side code and are never sent to the browser. Remove any old Supabase or service-account variables from `.env.local`; they are no longer used.

## Company details

Default contact details are configured in `lib/config.js`. Override them with `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP` (digits with country code), `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_ADDRESS`, `NEXT_PUBLIC_MAP_EMBED_URL` (Google Maps embed URL), or `NEXT_PUBLIC_SITE_URL`.

## Images

Country cards use gradients and flags until a landmark photo URL is configured. Use only photos you have rights to.

## To do before launch

- Replace sample jobs, internships, and testimonials with real content.
- Have the Privacy Policy and Terms reviewed legally.
