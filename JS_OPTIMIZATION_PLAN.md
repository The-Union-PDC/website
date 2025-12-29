# JavaScript Optimization Plan - PageSpeed 95+ Score

**Goal:** Reduce unused JavaScript and defer loading scripts to achieve 95+ on all PageSpeed/Core Web Vitals metrics.

---

## 🔍 Current JavaScript Analysis

### Dependencies (Bundle Size Impact):
1. **framer-motion** (~50-70KB gzipped) - Animation library
2. **lucide-react** (~15-20KB gzipped) - Icon library  
3. **react** + **react-dom** (~45KB gzipped) - Core framework
4. **next** - Framework overhead
5. **Third-party scripts** - Analytics (GA4, Clarity, Ahrefs)

### Current Issues:
1. ✅ **Good:** Third-party scripts use `strategy="lazyOnload"` 
2. ❌ **Issue:** All components load synchronously on initial page load
3. ❌ **Issue:** framer-motion loaded even for simple animations
4. ❌ **Issue:** Entire page is client-side (`"use client"`)
5. ❌ **Issue:** All icons from lucide-react loaded upfront

---

## 🎯 Optimization Strategy

### Phase 1: Component Lazy Loading (High Impact)

**Problem:** All components load on initial page load, even below-the-fold content.

**Solution:** Lazy load components that aren't immediately visible.

**Impact:** Reduces initial JavaScript bundle by ~40-50%

**Implementation:**
```typescript
// app/page.tsx
import dynamic from 'next/dynamic';

// Lazy load below-the-fold components
const SocialProof = dynamic(() => import('@/components/home/reviews'), {
  loading: () => <div className="h-screen bg-neutral-950" />, // Placeholder
});

const About = dynamic(() => import('@/components/home/about'));
const FightersGallery = dynamic(() => import('@/components/home/gym'));
const Schedule = dynamic(() => import('@/components/home/schedule'));
const Location = dynamic(() => import('@/components/home/location'));
const Footer = dynamic(() => import('@/components/layout/footer'));
const Legal = dynamic(() => import('@/components/layout/legal_bar'));
```

**Why This Works:**
- Hero and Navbar load immediately (above the fold)
- Other components load as user scrolls or after initial render
- Next.js automatically code-splits these into separate chunks
- Reduces initial bundle size significantly

---

### Phase 2: Replace Framer Motion with CSS Animations (High Impact)

**Problem:** framer-motion is ~50-70KB but only used for simple fade-in animations.

**Solution:** Replace with CSS animations (already in Tailwind/CSS).

**Current Usage:**
- Hero: Simple fade-in (`initial={{ y: 20, opacity: 0 }}`)
- Navbar: Mobile menu slide-in

**Replacement Strategy:**

1. **Hero Animations** → CSS classes:
```css
/* Add to globals.css */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}
```

2. **Navbar Mobile Menu** → CSS transitions (already using Tailwind)

**Impact:** Removes ~50-70KB from bundle

---

### Phase 3: Optimize Icon Loading (Medium Impact)

**Problem:** All lucide-react icons loaded upfront.

**Solution:** Use dynamic imports or replace with SVG sprites.

**Option A - Dynamic Imports:**
```typescript
// Only load icons when needed
const MessageCircle = dynamic(() => 
  import('lucide-react').then(mod => ({ default: mod.MessageCircle }))
);
```

**Option B - SVG Sprites (Better):**
- Create SVG sprite sheet
- Use `<use>` tags to reference icons
- Reduces bundle size significantly

**Impact:** Reduces bundle by ~10-15KB

---

### Phase 4: Optimize Third-Party Scripts (Low-Medium Impact)

**Current:** Already using `lazyOnload` ✅

**Additional Optimization:**
1. **Conditional Loading:** Only load analytics after user interaction
2. **Intersection Observer:** Load scripts when user scrolls to certain sections
3. **RequestIdleCallback:** Load non-critical scripts during idle time

**Implementation:**
```typescript
// Load analytics only after user interaction
useEffect(() => {
  const loadAnalytics = () => {
    // Load GA4, Clarity, etc. only after first interaction
  };
  
  document.addEventListener('click', loadAnalytics, { once: true });
  document.addEventListener('scroll', loadAnalytics, { once: true });
}, []);
```

---

### Phase 5: Code Splitting & Tree Shaking (Medium Impact)

**Optimizations:**
1. Ensure Next.js automatic code splitting is working
2. Use dynamic imports for heavy components
3. Verify tree shaking is removing unused code

**Check:**
```bash
npm run build
# Check bundle analyzer output
```

---

## 📊 Expected Impact

| Optimization | Bundle Reduction | PageSpeed Impact | Status |
|-------------|------------------|-----------------|--------|
| Lazy Load Components | -40-50% | +10-15 points | ✅ **COMPLETED** |
| Remove framer-motion | -50-70KB | +8-12 points | ✅ **COMPLETED** |
| Optimize Icons | -10-15KB | +3-5 points | ⏳ Optional |
| Optimize Scripts | -5-10KB | +2-3 points | ⏳ Optional |
| **Total (Phases 1-2)** | **-60-70%** | **+18-27 points** | ✅ **COMPLETED** |

---

## 🚀 Implementation Priority

### Priority 1 (Do First - Highest Impact):
1. ✅ **COMPLETED** - Lazy load below-the-fold components
2. ✅ **COMPLETED** - Replace framer-motion with CSS animations

### Priority 2 (Do Second - Medium Impact):
3. Optimize icon loading
4. Further optimize third-party scripts

### Priority 3 (Optional - Fine-tuning):
5. Code splitting verification
6. Bundle analysis and optimization

---

## 📝 Step-by-Step Implementation

### Step 1: Lazy Load Components
- Modify `app/page.tsx` to use `dynamic()` imports
- Keep Hero and Navbar as regular imports (above fold)
- Test that everything still works

### Step 2: Remove framer-motion
- Replace hero animations with CSS
- Replace navbar animations with CSS transitions
- Remove framer-motion from package.json
- Test animations still work

### Step 3: Verify & Test
- Run `npm run build` and check bundle sizes
- Test PageSpeed Insights
- Verify all functionality works
- Check Core Web Vitals

---

## ⚠️ Important Notes

1. **Test Thoroughly:** Ensure all animations and interactions still work
2. **Progressive Enhancement:** Site should work without JavaScript (for SEO)
3. **Monitor Metrics:** Check PageSpeed scores after each change
4. **User Experience:** Don't sacrifice UX for performance

---

## 🎯 Target Metrics

After optimizations:
- **LCP:** < 1.5s (currently likely 2-2.5s)
- **FID/INP:** < 50ms (currently likely 100-200ms)
- **CLS:** < 0.05 (already good)
- **FCP:** < 1.0s (currently likely 1.5-2s)
- **PageSpeed Score:** 95+ (currently likely 75-85)

---

## 🔧 Tools for Verification

1. **Next.js Bundle Analyzer:**
```bash
npm install @next/bundle-analyzer
```

2. **PageSpeed Insights:**
- https://pagespeed.web.dev/
- Test before and after

3. **Lighthouse (Chrome DevTools):**
- Run in incognito mode
- Check JavaScript bundle sizes

---

**Ready to implement?** Start with Phase 1 (lazy loading) for immediate impact!

