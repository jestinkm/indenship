# START HERE 🚀

Your IndeNship app is ready. Here's what you need to do:

## 1️⃣ Create `.env.local` File

Copy this to `.env.local` in your project root:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_firebase_app_id

# EmailJS Configuration - Use these exact values
REACT_APP_EMAILJS_SERVICE_ID=service_xxxxxx
REACT_APP_EMAILJS_TEMPLATE_ID=template_7kl3a9p
REACT_APP_EMAILJS_PUBLIC_KEY=PQnnhKVLFzCLlyDcv

# Support Email
REACT_APP_SUPPORT_EMAIL=support@indenship.com
```

**Get Firebase values from:** [Firebase Console](https://console.firebase.google.com)

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Set Up EmailJS Template

Go to [EmailJS Dashboard](https://dashboard.emailjs.com) and create/verify a template with these variables:
- `{{to_email}}`
- `{{user_name}}`
- `{{email_type}}`
- `{{login_link}}`
- `{{rejection_reason}}`

(Full template example in `EMAILJS_INTEGRATION.md`)

## 4️⃣ Start the App

```bash
npm start
```

App opens at http://localhost:3000

## 🧪 Test It

1. **Sign up**: Go to `/signup` → Create account
2. **Approve**: Log in as admin → Go to `/admin/dashboard` → Approve user
3. **Check email**: User should receive approval email
4. **Monitor**: Check EmailJS dashboard for activity

## 📚 Documentation

Read in this order:

| File | When | What |
|------|------|------|
| `EMAILJS_SETUP_COMPLETE.md` | First | Complete setup guide |
| `ENV_SETUP_GUIDE.md` | Setup | Detailed env setup |
| `EMAILJS_INTEGRATION.md` | Setup | EmailJS details |
| `QUICKSTART.md` | Testing | Quick test guide |
| `README.md` | Reference | Project overview |

## ⚠️ Common Mistakes

❌ **Don't forget** to create `.env.local`
❌ **Don't restart** app without creating .env.local
❌ **Don't commit** `.env.local` to git
❌ **Don't use** placeholder values

## ✅ Quick Checklist

- [ ] `.env.local` created with all credentials
- [ ] Firebase credentials filled in (not placeholders)
- [ ] EmailJS credentials filled in (exact values: service_xxxxxx, template_7kl3a9p, PQnnhKVLFzCLlyDcv)
- [ ] `npm install` completed
- [ ] EmailJS template created
- [ ] Dev server started with `npm start`
- [ ] App loads at http://localhost:3000 without errors

## 🆘 Help

**Stuck on Firebase?**
→ See `ENV_SETUP_GUIDE.md` → Section "Firebase Credentials"

**Stuck on EmailJS?**
→ See `EMAILJS_SETUP_COMPLETE.md` → Step 3

**Email not sending?**
→ See `EMAILJS_INTEGRATION.md` → "Troubleshooting"

**App won't start?**
→ See `CHANGES_SUMMARY.md` → "Common Issues & Fixes"

## 📋 What Was Changed?

- ✅ Added `@emailjs/browser` package
- ✅ Updated `src/services/brevoService.js` to use EmailJS
- ✅ Deleted `src/config/brevo.js`
- ✅ Updated environment variables
- ✅ Updated documentation

**No other code changes needed!**

## 🎯 Next Steps After Setup

1. Test signup → approval → email flow
2. Customize email template in EmailJS
3. Add more fields to user profiles (optional)
4. Deploy to production
5. Monitor emails in EmailJS dashboard

## 📱 Your Credentials (Bookmark This!)

```
Service ID:   service_xxxxxx
Template ID:  template_7kl3a9p
Public Key:   PQnnhKVLFzCLlyDcv
```

These go in `.env.local` under:
- `REACT_APP_EMAILJS_SERVICE_ID`
- `REACT_APP_EMAILJS_TEMPLATE_ID`
- `REACT_APP_EMAILJS_PUBLIC_KEY`

## 🚀 Ready?

```bash
# 1. Create .env.local (copy template above)
# 2. Run this:
npm install && npm start
# 3. Test at http://localhost:3000
```

---

**Questions?** Read `EMAILJS_SETUP_COMPLETE.md` for detailed instructions!

**Status:** ✅ Ready to use
**Last Updated:** 2024
