# Environment Setup Instructions

## Quick Start

### 1. Create `.env` File

Create a file named `.env` in the root directory of the project:

**Windows (PowerShell):**
```powershell
@"
RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe
RESEND_AUDIENCE_ID=
NODE_ENV=development
"@ | Out-File -FilePath .env -Encoding UTF8
```

**Mac/Linux (Terminal):**
```bash
cat > .env << 'EOF'
RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe
RESEND_AUDIENCE_ID=
NODE_ENV=development
EOF
```

**Or manually create the file:**
```env
RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe
RESEND_AUDIENCE_ID=
NODE_ENV=development
```

### 2. Get Your Audience ID

**Option A: From Resend Dashboard**
1. Visit: https://resend.com/audiences
2. Copy your Audience ID
3. Add it to `.env` file: `RESEND_AUDIENCE_ID=your_id_here`

**Option B: Create via Script**
```bash
# Set the API key in your environment first
export RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe

# Run the setup script
npm run setup:audience
```

Copy the generated Audience ID into your `.env` file.

### 3. Verify Email Domains

In your Resend dashboard, ensure these domains are verified:
- `northshorepickleballclub.org`

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5000` and test the newsletter subscription in the footer!

---

**For Cloudflare Pages Deployment:**

Add environment variables in Cloudflare Pages dashboard:
1. Go to your site → Settings → Environment Variables
2. Add:
   - `RESEND_API_KEY` = `re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe`
   - `RESEND_AUDIENCE_ID` = `your_audience_id`
   - `NODE_ENV` = `production`

---

As and if the Lord will ✨

