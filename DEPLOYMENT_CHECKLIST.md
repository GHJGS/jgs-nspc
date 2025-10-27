# ✅ Deployment Checklist - NSPC Newsletter System

Use this checklist to ensure smooth deployment and testing.

---

## Pre-Deployment (Local Testing)

### 1. Environment Setup
- [ ] Create `.env` file in project root
- [ ] Add `RESEND_API_KEY=re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe`
- [ ] Get Audience ID from Resend dashboard OR run `npm run setup:audience`
- [ ] Add `RESEND_AUDIENCE_ID=your_id` to `.env`
- [ ] Add `NODE_ENV=development` to `.env`

### 2. Resend Dashboard Verification
- [ ] Log into https://resend.com
- [ ] Verify domain `northshorepickleballclub.org` is verified
- [ ] Confirm these email addresses work:
  - [ ] `noreply@northshorepickleballclub.org`
  - [ ] `newsletter@northshorepickleballclub.org`
- [ ] Note your Audience name: "NSPC Newsletter Subscribers" (or your preference)
- [ ] Copy Audience ID

### 3. Local Testing
- [ ] Run `npm install` (if needed)
- [ ] Run `npm run dev`
- [ ] Navigate to `http://localhost:5000`
- [ ] Scroll to footer
- [ ] Test newsletter subscription:
  - [ ] Enter test email (use your own email)
  - [ ] Click "Subscribe to Newsletter"
  - [ ] "You're In!" success message appears
  - [ ] Success message displays for ~5 seconds
  - [ ] Form resets automatically

### 4. Email Verification
- [ ] Check subscriber inbox for welcome email
  - [ ] Email received from `noreply@northshorepickleballclub.org`
  - [ ] Subject: "Welcome to North Shore Pickleball Club Newsletter"
  - [ ] Email displays correctly (colors, layout, text)
  - [ ] Phone link works: `tel:0490109334`
  - [ ] Email link works: `info@northshorepickleballclub.org`
  - [ ] YouTube link works: `https://www.youtube.com/@AussieJohnG`

- [ ] Check owner inbox (`info@northshorepickleballclub.org`)
  - [ ] Email received from `newsletter@northshorepickleballclub.org`
  - [ ] Subject: "New Newsletter Subscriber: [email]"
  - [ ] Subscriber details clearly displayed
  - [ ] Timestamp shows Sydney timezone
  - [ ] Copy of welcome email included below

- [ ] Check Resend Dashboard
  - [ ] Go to Audiences
  - [ ] Confirm subscriber was added to audience
  - [ ] Verify contact shows in list

### 5. Code Review
- [ ] Run `npm run check` (TypeScript check)
- [ ] No linter errors
- [ ] All files saved
- [ ] Review git diff to confirm changes

---

## Deployment to GitHub

### 6. Git Commit & Push
- [ ] Open Git Bash or GitHub Desktop
- [ ] Navigate to project directory
- [ ] Stage changes:
  ```bash
  git add .
  ```
- [ ] Verify staged files:
  ```bash
  git status
  ```
- [ ] Commit with descriptive message:
  ```bash
  git commit -m "feat: implement world-class newsletter system with Resend API integration

  - Add beautiful HTML email templates (W3C compliant)
  - Integrate Resend API for email delivery
  - Add automatic audience management
  - Update email addresses per requirements (newsletter@nspc)
  - Add comprehensive documentation
  - Implement 5-second success notification
  - Add setup scripts and guides"
  ```
- [ ] Push to GitHub:
  ```bash
  git push origin main
  ```
- [ ] Verify push succeeded
- [ ] Check GitHub repo to confirm files are there

---

## Cloudflare Pages Configuration

### 7. Environment Variables
- [ ] Log into Cloudflare Dashboard
- [ ] Navigate to Pages
- [ ] Select your NSPC site
- [ ] Go to Settings → Environment Variables
- [ ] Add for **Production**:
  - [ ] `RESEND_API_KEY` = `re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe`
  - [ ] `RESEND_AUDIENCE_ID` = `[your_audience_id]`
  - [ ] `NODE_ENV` = `production`
- [ ] Add for **Preview** (optional, same values):
  - [ ] `RESEND_API_KEY` = `re_fTLX5fgf_MZsVENc4rHpqv52f2BnkBVpe`
  - [ ] `RESEND_AUDIENCE_ID` = `[your_audience_id]`
  - [ ] `NODE_ENV` = `development`
- [ ] Save all environment variables

### 8. Deployment
- [ ] Cloudflare auto-deploys from GitHub push
- [ ] Monitor deployment in Cloudflare dashboard
- [ ] Wait for "Success" status
- [ ] Note the deployment URL

---

## Production Testing

### 9. Live Site Testing
- [ ] Visit your live site (northshorepickleballclub.org)
- [ ] Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- [ ] Scroll to footer
- [ ] Test newsletter subscription with NEW test email
  - [ ] Enter different test email
  - [ ] Click "Subscribe to Newsletter"
  - [ ] Success message appears
  - [ ] Success message disappears after 5 seconds

### 10. Production Email Verification
- [ ] Check new test email inbox for welcome email
  - [ ] Email received within 1 minute
  - [ ] From address: `noreply@northshorepickleballclub.org`
  - [ ] All content displays correctly
  - [ ] All links work

- [ ] Check owner inbox (`info@northshorepickleballclub.org`)
  - [ ] Notification received within 1 minute
  - [ ] From address: `newsletter@northshorepickleballclub.org`
  - [ ] Subscriber info correct
  - [ ] Timestamp accurate

- [ ] Check Resend Dashboard
  - [ ] New contact added to audience
  - [ ] Both emails show in "Emails" log
  - [ ] Status: "Delivered"

---

## Post-Deployment

### 11. Monitoring
- [ ] Monitor for 24 hours
- [ ] Check server logs (if available)
- [ ] Verify no error emails from Cloudflare
- [ ] Test with 2-3 additional emails

### 12. Documentation
- [ ] Share success with team (if applicable)
- [ ] Update any internal wikis/docs
- [ ] Bookmark Resend dashboard for future broadcasts

### 13. First Broadcast (When Ready)
- [ ] Log into Resend Dashboard
- [ ] Go to Broadcasts or use API
- [ ] Select "NSPC Newsletter Subscribers" audience
- [ ] Compose first newsletter
- [ ] Send test to yourself first
- [ ] Send to audience

---

## Troubleshooting Reference

### Issue: "RESEND_API_KEY not found"
**Solution**: 
- Verify `.env` file exists locally
- For Cloudflare, check environment variables are set
- Redeploy after adding variables

### Issue: "Could not add to audience"
**Solution**:
- Non-blocking warning, subscription still works
- Usually means subscriber already exists
- Or RESEND_AUDIENCE_ID not set (defaults to 'default')

### Issue: Emails not sending
**Solution**:
- Verify API key is correct
- Check domain verification in Resend
- Review Resend dashboard logs
- Check server logs for detailed errors

### Issue: Success message not showing
**Solution**:
- Check browser console for errors
- Verify API endpoint returns 200 status
- Clear cache and hard refresh
- Check Footer component is properly loaded

---

## Success Criteria ✨

You'll know everything is working when:

✅ Subscriber receives beautiful welcome email within 1 minute  
✅ Owner receives detailed notification within 1 minute  
✅ Subscriber appears in Resend Audience  
✅ Success message displays correctly on website  
✅ No errors in server logs  
✅ All links in emails work  
✅ Emails display correctly on mobile and desktop  
✅ System handles duplicate subscriptions gracefully  

---

## Support Resources

- **Resend Documentation**: https://resend.com/docs
- **Resend Dashboard**: https://resend.com
- **Implementation Summary**: See `NEWSLETTER_IMPLEMENTATION_SUMMARY.md`
- **Quick Start Guide**: See `QUICK_START.md`
- **Email Reference**: See `EMAIL_PREVIEW_REFERENCE.md`

---

**As and if the Lord will** ✨

**Deployment Date**: __________________  
**Deployed By**: Professor DA  
**Status**: ⬜ Not Started | ⬜ In Progress | ⬜ Complete  

