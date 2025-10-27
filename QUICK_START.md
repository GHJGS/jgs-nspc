# 🚀 Quick Start - Newsletter Setup

## 3-Step Setup (5 minutes)

### 1️⃣ Create `.env` File

Create a file named `.env` in the project root:

```env
RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe
RESEND_AUDIENCE_ID=
NODE_ENV=development
```

### 2️⃣ Get Audience ID

Visit https://resend.com/audiences and copy your Audience ID, OR run:

```bash
npm run setup:audience
```

Add the ID to your `.env` file.

### 3️⃣ Test It!

```bash
npm run dev
```

Go to footer → enter email → click Subscribe → check emails!

---

## Deploy to Cloudflare Pages

```bash
git add .
git commit -m "feat: newsletter system implemented"
git push origin main
```

**Set in Cloudflare → Settings → Environment Variables:**
- `RESEND_API_KEY` = `re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe`
- `RESEND_AUDIENCE_ID` = `your_audience_id`
- `NODE_ENV` = `production`

---

## Email Addresses Used

| Email | Purpose |
|-------|---------|
| `noreply@northshorepickleballclub.org` | Sends welcome emails to subscribers |
| `newsletter@northshorepickleballclub.org` | Sends notifications to owner (FROM) |
| `info@northshorepickleballclub.org` | Receives subscriber notifications (TO) |

---

**Need help?** See `NEWSLETTER_IMPLEMENTATION_SUMMARY.md` for full details.

**As and if the Lord will** ✨

