# Analytics Verification Guide

**Purpose:** Verify that Google Tag Manager, Microsoft Clarity, and Ahrefs Analytics are working correctly after interaction-based loading optimization.

---

## 🔍 Quick Verification Methods

### Method 1: Browser DevTools (Easiest)

1. **Open your site:** `https://www.theunionmuaythaiboxing.com`
2. **Open Chrome DevTools:** Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
3. **Go to Network tab**
4. **Filter by domain:**
   - `googletagmanager.com` - For GTM
   - `clarity.ms` - For Clarity
   - `ahrefs.com` - For Ahrefs

5. **Test the loading:**
   - **Before interaction:** Scripts should NOT be loaded
   - **After clicking/scrolling:** Scripts should load
   - **Check status:** Should show `200` (success)

---

## 📊 Detailed Verification by Service

### 1. Google Tag Manager (GTM) Verification

#### Method A: Network Tab Check
1. Open DevTools → Network tab
2. Filter: `googletagmanager.com`
3. Refresh page (scripts should NOT load yet)
4. Click anywhere or scroll
5. **Expected:** See requests to:
   - `gtag/js?id=G-6FWQ9W37D6`
   - Status: `200 OK`

#### Method B: Console Check
1. Open DevTools → Console tab
2. After interaction, type: `window.dataLayer`
3. **Expected:** Should return an array (not `undefined`)
4. Type: `typeof gtag`
5. **Expected:** Should return `"function"` (not `"undefined"`)

#### Method C: GTM Debug Mode
1. Install [Google Tag Assistant](https://tagassistant.google.com/) Chrome extension
2. Visit your site
3. Click the extension icon
4. **Expected:** Should detect GTM container `G-6FWQ9W37D6`
5. Should show tags firing after interaction

#### Method D: Real-Time Reports
1. Go to [Google Analytics](https://analytics.google.com/)
2. Navigate to: **Reports → Realtime → Overview**
3. Visit your site and interact (click/scroll)
4. **Expected:** Should see your visit appear in real-time (may take 10-30 seconds)

---

### 2. Microsoft Clarity Verification

#### Method A: Network Tab Check
1. Open DevTools → Network tab
2. Filter: `clarity.ms`
3. Refresh page (should NOT load yet)
4. Click or scroll
5. **Expected:** See request to:
   - `clarity.ms/tag/urxoxfyxjs`
   - Status: `200 OK`

#### Method B: Console Check
1. Open DevTools → Console tab
2. After interaction, type: `window.clarity`
3. **Expected:** Should return an object (not `undefined`)

#### Method C: Clarity Dashboard
1. Go to [Microsoft Clarity Dashboard](https://clarity.microsoft.com/)
2. Sign in and select your project
3. **Expected:** Should see:
   - Sessions recording (may take a few minutes to appear)
   - Heatmaps data
   - User interactions

#### Method D: Clarity Script Check
1. Open DevTools → Console
2. After interaction, type: `clarity('get', 'version')`
3. **Expected:** Should return Clarity version number

---

### 3. Ahrefs Analytics Verification

#### Method A: Network Tab Check
1. Open DevTools → Network tab
2. Filter: `ahrefs.com`
3. Refresh page (should NOT load yet)
4. Click or scroll
5. **Expected:** See request to:
   - `analytics.ahrefs.com/analytics.js`
   - Status: `200 OK`

#### Method B: Console Check
1. Open DevTools → Console tab
2. After interaction, check for Ahrefs script
3. Look for any Ahrefs-related variables in `window` object

#### Method C: Ahrefs Dashboard
1. Go to [Ahrefs Web Analytics](https://ahrefs.com/web-analytics)
2. Sign in to your account
3. **Expected:** Should see:
   - Traffic data
   - Page views
   - User sessions

---

## 🧪 Step-by-Step Testing Procedure

### Test 1: Initial Load (No Scripts)
1. Open site in **Incognito/Private window**
2. Open DevTools → Network tab
3. Filter by: `googletagmanager.com|clarity.ms|ahrefs.com`
4. Refresh page
5. **Expected Result:** ✅ No requests to these domains

### Test 2: After Interaction (Scripts Load)
1. Still in same session
2. **Click anywhere** on the page OR **scroll down**
3. Watch Network tab
4. **Expected Result:** ✅ Scripts should load:
   - GTM: `gtag/js?id=G-6FWQ9W37D6`
   - Clarity: `clarity.ms/tag/urxoxfyxjs`
   - Ahrefs: `analytics.ahrefs.com/analytics.js`

### Test 3: Functionality Check
1. After scripts load, verify they work:
   - **GTM:** Check `window.dataLayer` exists
   - **Clarity:** Check `window.clarity` exists
   - **Ahrefs:** Check script loaded successfully

### Test 4: Fallback Timer Check
1. Open site in new incognito window
2. **Don't interact** (don't click or scroll)
3. Wait 3-5 seconds
4. Check Network tab
5. **Expected Result:** ✅ GTM should load after 3 seconds (fallback)

---

## 🔧 Troubleshooting

### Issue: Scripts Not Loading After Interaction

**Check:**
1. Open Console tab
2. Look for JavaScript errors
3. Verify the event listeners are attached:
   ```javascript
   // In Console, check if events are registered
   document.addEventListener('click', function() { console.log('click detected'); });
   ```

**Solution:**
- Ensure scripts use `strategy="afterInteractive"`
- Check that event listeners are properly attached
- Verify no JavaScript errors blocking execution

---

### Issue: Analytics Not Tracking

**Check:**
1. Verify scripts actually loaded (Network tab)
2. Check Console for errors
3. Verify tracking IDs are correct:
   - GTM: `G-6FWQ9W37D6`
   - Clarity: `urxoxfyxjs`
   - Ahrefs: `KScE2QKwJsmVo0XPICAYqw`

**Solution:**
- Scripts may need a few seconds to initialize
- Check analytics dashboards (may take 10-30 seconds to show data)
- Verify you're testing in a real browser (not headless)

---

### Issue: Scripts Load Too Early

**Check:**
1. Network tab should show scripts load AFTER interaction
2. If they load immediately, check:
   - Script strategy should be `afterInteractive`
   - Event listeners should be properly set up

**Solution:**
- Verify the optimization code is deployed
- Check that `dangerouslySetInnerHTML` is used correctly
- Ensure event listeners use `{ once: true }` to prevent multiple loads

---

## ✅ Success Criteria

### All Analytics Working If:
- ✅ Scripts don't load on initial page load
- ✅ Scripts load after first interaction (click/scroll)
- ✅ Scripts load via fallback timer if no interaction
- ✅ `window.dataLayer` exists (GTM)
- ✅ `window.clarity` exists (Clarity)
- ✅ No JavaScript errors in Console
- ✅ Analytics dashboards show data (after 10-30 seconds)

---

## 📝 Quick Test Checklist

- [ ] Open site in incognito window
- [ ] Check Network tab - no analytics scripts on initial load
- [ ] Click or scroll on page
- [ ] Check Network tab - analytics scripts should load
- [ ] Check Console - `window.dataLayer` exists (GTM)
- [ ] Check Console - `window.clarity` exists (Clarity)
- [ ] Wait 3 seconds without interaction - GTM should load (fallback)
- [ ] Check analytics dashboards show data

---

## 🎯 Expected Behavior Summary

| Event | GTM | Clarity | Ahrefs |
|-------|-----|---------|--------|
| Initial Load | ❌ Not loaded | ❌ Not loaded | ❌ Not loaded |
| After Click/Scroll | ✅ Loads | ✅ Loads | ✅ Loads |
| After 3s (no interaction) | ✅ Loads (fallback) | ❌ Not loaded | ❌ Not loaded |
| After 5s (no interaction) | ✅ Loaded | ✅ Loads (fallback) | ❌ Not loaded |
| After 7s (no interaction) | ✅ Loaded | ✅ Loaded | ✅ Loads (fallback) |

---

**Note:** Analytics data may take 10-30 seconds to appear in dashboards. Real-time testing should show scripts loading immediately after interaction.

