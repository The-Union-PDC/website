# Mobile Performance Optimization Plan

**Issue:** Mobile PageSpeed dropped while desktop improved  
**Root Cause:** Mobile devices have slower networks and less processing power, making unused JavaScript more impactful  
**Target:** Maintain desktop performance while improving mobile to 95+

---

## 🔍 Problem Analysis

### Current Issues (from PageSpeed Insights):

1. **Google Maps: 121.4 KiB unused** ⚠️ **HIGHEST IMPACT**
   - Maps iframe loads immediately when Location component loads
   - Pulls in ~213.6 KiB of Maps JavaScript
   - Only ~92 KiB is actually used
   - **Impact:** Blocks mobile rendering, slows LCP

2. **Google Tag Manager: 55.4 KiB unused** ⚠️ **MEDIUM IMPACT**
   - Already using `lazyOnload` but still loads too early
   - Could be deferred until user interaction

3. **First-party JavaScript: 26.5 KiB unused** ⚠️ **LOW IMPACT**
   - Chunk `249261e921aeebba.js` has unused code
   - Likely tree-shaking or code-splitting issue

---

## 🎯 Why Mobile Dropped

**Mobile Constraints:**
- Slower network speeds (3G/4G vs WiFi)
- Less processing power
- Smaller memory
- More aggressive throttling

**What Happened:**
- Desktop: Faster network/CPU can handle the JavaScript load
- Mobile: Same JavaScript load causes significant delays
- Google Maps is the biggest culprit (121KB unused on mobile)

---

## 📋 Optimization Strategy

### Phase 1: Optimize Google Maps (Highest Priority) 🎯

**Problem:** Maps iframe loads immediately when Location component loads, even though it's below the fold.

**Solution:** Load Maps only when user scrolls near it (Intersection Observer)

**Implementation:**
1. Replace iframe with placeholder initially
2. Use Intersection Observer to detect when user scrolls near Location section
3. Load Maps iframe only when visible or about to be visible
4. Show static map image as fallback on mobile

**Expected Impact:**
- **Mobile:** -121 KiB unused JavaScript
- **LCP Improvement:** Faster initial load
- **PageSpeed Gain:** +15-20 points on mobile

---

### Phase 2: Further Optimize Google Tag Manager 🎯

**Problem:** GTM loads with `lazyOnload` but still loads too early on mobile.

**Solution:** Load only after user interaction (click/scroll)

**Implementation:**
1. Keep current `lazyOnload` strategy
2. Add additional delay: Only load after first user interaction
3. Use `requestIdleCallback` for non-critical analytics

**Expected Impact:**
- **Mobile:** -55 KiB on initial load
- **PageSpeed Gain:** +5-8 points

---

### Phase 3: Optimize First-Party JavaScript 🎯

**Problem:** Chunk has 26.5 KiB unused code.

**Solution:** 
1. Analyze bundle to identify unused code
2. Improve tree-shaking
3. Split chunks more efficiently

**Expected Impact:**
- **Mobile:** -26 KiB
- **PageSpeed Gain:** +2-3 points

---

## 🚀 Implementation Plan

### Priority 1: Google Maps Optimization ✅ **COMPLETED**

**✅ Implemented: Intersection Observer**
- Maps load only when Location section is visible (200px before)
- Placeholder shown until map loads
- Best user experience maintained
- Functionality preserved

---

### Priority 2: Google Tag Manager Optimization ✅ **COMPLETED**

**✅ Implemented: Interaction-Based Loading**
- GTM loads only after user interaction (click, scroll, touchstart, keydown)
- Fallback: Loads after 3 seconds if no interaction
- Same optimization applied to Clarity and Ahrefs
- Analytics still work correctly

---

### Priority 3: First-Party JavaScript Optimization

**Steps:**
1. Run bundle analyzer
2. Identify unused code
3. Improve imports (use named imports)
4. Split large chunks

---

## 📊 Expected Results

| Optimization | Mobile Savings | Mobile PageSpeed Gain | Desktop Impact |
|-------------|----------------|----------------------|----------------|
| Google Maps | -121 KiB | +15-20 points | ✅ No change |
| GTM Optimization | -55 KiB | +5-8 points | ✅ No change |
| First-party JS | -26 KiB | +2-3 points | ✅ No change |
| **Total** | **-202 KiB** | **+22-31 points** | **✅ Maintained** |

**Target Mobile Score:** 95+ (from current ~70-80)

---

## 🎯 Implementation Steps

### Step 1: Google Maps Intersection Observer
1. Create `LazyMap` component
2. Use Intersection Observer
3. Load iframe only when visible
4. Test on mobile

### Step 2: GTM Interaction-Based Loading
1. Modify script loading in `layout.tsx`
2. Add interaction listeners
3. Test analytics still work

### Step 3: Bundle Analysis
1. Install bundle analyzer
2. Identify unused code
3. Optimize imports

---

## ✅ Success Criteria

- **Mobile PageSpeed:** 95+
- **Desktop PageSpeed:** Maintained at 95+
- **LCP Mobile:** < 2.5s
- **FCP Mobile:** < 1.8s
- **All functionality preserved**

---

## 🔧 Technical Details

### Google Maps Optimization

**Current:**
```tsx
<iframe 
  src="https://www.google.com/maps/embed?pb=..."
  loading="lazy"
/>
```

**Optimized:**
```tsx
// Load only when visible
const [shouldLoadMap, setShouldLoadMap] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setShouldLoadMap(true);
      observer.disconnect();
    }
  });
  
  observer.observe(mapRef.current);
}, []);
```

---

**Ready to implement?** Start with Google Maps optimization for maximum impact!

