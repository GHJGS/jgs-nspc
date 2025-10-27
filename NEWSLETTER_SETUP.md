# Newsletter Setup Guide

## Resend API Configuration

This guide will help you configure the Resend API for the NSPC Newsletter functionality.

### Step 1: Create `.env` File

Create a `.env` file in the root directory with the following content:

```env
RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe
RESEND_AUDIENCE_ID=your_audience_id_here
```

### Step 2: Get Your Audience ID

You have two options:

#### Option A: Use Existing Audience
1. Log into [Resend Dashboard](https://resend.com/audiences)
2. Go to **Audiences** section
3. Copy the Audience ID from your existing audience
4. Paste it into the `.env` file

#### Option B: Create New Audience via API
Run the helper script to create a new audience:

```bash
npm run setup:audience
```

This will create an audience named "NSPC Newsletter Subscribers" and display the Audience ID.

### Step 3: Verify Email Domains

Ensure the following email addresses are verified in your Resend account:
- `noreply@northshorepickleballclub.org` (for subscriber emails)
- `newsletter@northshorepickleballclub.org` (for owner notifications)

### Step 4: Test the Newsletter

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to the website footer
3. Enter an email address and click "Subscribe to Newsletter"
4. Verify:
   - Success message appears for 5 seconds
   - Subscriber receives welcome email
   - Owner receives notification at `info@northshorepickleballclub.org`
   - Subscriber is added to Resend Audience

## Email Flow

### For Subscribers:
- **From**: `North Shore Pickleball Club <noreply@northshorepickleballclub.org>`
- **Subject**: "Welcome to North Shore Pickleball Club Newsletter"
- **Content**: Beautiful welcome email with club information, schedule, and call-to-action

### For Owner:
- **From**: `NSPC Newsletter <newsletter@northshorepickleballclub.org>`
- **To**: `info@northshorepickleballclub.org`
- **Subject**: "New Newsletter Subscriber: [email]"
- **Content**: Subscriber details + copy of welcome email sent to subscriber

## Troubleshooting

### "Could not add to audience" Warning
This is normal if:
- The subscriber already exists in the audience
- The RESEND_AUDIENCE_ID is not set (defaults to 'default')

The subscription will still work - the warning is non-blocking.

### Email Not Sending
1. Verify your RESEND_API_KEY is correct
2. Check that email domains are verified in Resend dashboard
3. Review server logs for detailed error messages

## Broadcasting to Subscribers

Once subscribers are added to your Resend Audience, you can send broadcast emails:

1. Log into [Resend Dashboard](https://resend.com/emails)
2. Go to **Broadcasts** or use the API
3. Select your "NSPC Newsletter Subscribers" audience
4. Compose and send your newsletter

---

**As and if the Lord will** ✨

