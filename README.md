# 🎨 OASIS PM - FRONTEND

## Next.js 14 + Supabase + Tailwind CSS

**Platform:** Vercel (via GitHub deployment)  
**Framework:** Next.js 14 with App Router  
**Styling:** Tailwind CSS + Custom Design System  
**Authentication:** Supabase Auth

---

## 🚀 Quick Start

### **Prerequisites:**
- Node.js 18+ installed
- Git installed
- Supabase project created
- Database schema deployed

### **1. Clone & Install:**

```bash
# Clone repository
git clone https://github.com/yourusername/OASIS-PM-FRONT.git
cd OASIS-PM-FRONT

# Install dependencies
npm install
```

### **2. Environment Configuration:**

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### **3. Run Development Server:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
OASIS-PM-FRONT/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Homepage (Hero + Services + Products)
│   ├── layout.tsx           # Root layout
│   ├── services/            # Service tiers pages
│   ├── products/            # Digital products catalog
│   ├── portfolio/           # Portfolio showcase
│   ├── about/               # About OASIS
│   ├── contact/             # Contact form
│   └── legal/               # Privacy, Terms, Cookies
├── components/              # React components
│   ├── layout/              # Header, Footer, Navigation
│   ├── sections/            # Page sections
│   └── ui/                  # Reusable UI components
├── lib/                     # Core libraries
│   ├── supabase.ts          # Supabase client
│   └── api.ts               # API client
├── utils/                   # Utility functions
├── styles/                  # Global styles
├── public/                  # Static assets
└── package.json            # Dependencies

```

---

## 🎨 Design System

### **Color Palette:**

- **Primary:** Blue (`#0ea5e9`) - Trust, professionalism
- **Secondary:** Purple (`#a855f7`) - Innovation, creativity
- **Success:** Green (`#10b981`)
- **Warning:** Amber (`#f59e0b`)
- **Error:** Red (`#ef4444`)

### **Typography:**

- **Sans:** Inter (body text)
- **Mono:** JetBrains Mono (code)

### **Component Library:**

- Buttons (Primary, Secondary, Outline)
- Cards (Product, Service, Testimonial)
- Forms (Input, Textarea, Select)
- Navigation (Header, Footer, Breadcrumbs)
- Modals & Dialogs
- Loading States
- Error States

---

## 📱 Pages & Features

### **Homepage (70% Marketplace, 30% Portfolio):**

**Above the Fold:**
- Hero section dengan proven metrics ($20K+ revenue)
- CTA buttons (Explore Services, Browse Products)

**Marketplace Focus (70%):**
1. **Services Section:**
   - 3 service tiers cards
   - Pricing, features, benefits
   - "Request Consultation" CTA

2. **Digital Products Section:**
   - 4 OASIS branded products
   - Product bundle offer
   - "Buy Now" / "Learn More" CTAs

3. **Custom Services Section:**
   - Custom templates, docs, implementations
   - "Request Quote" form

**Portfolio Showcase (30%):**
4. **OASIS v3 Highlight:**
   - Trinity Moat Framework overview
   - Real metrics & results
   - Technology stack
   - "View Case Study" link

5. **Testimonials:**
   - Client reviews
   - 5-star ratings
   - Company logos

6. **Contact CTA:**
   - Newsletter signup
   - Contact form link
   - Social media links

---

### **Services Pages:**

**`/services`** - Overview of all service tiers

**`/services/quick-consultation`** - Tier 1 details
- Price: Rp 500K-1.5M
- Duration: 1-2 hours
- Deliverables list
- Unique benefits
- "Book Now" form

**`/services/implementation-project`** - Tier 2 details
- Price: Rp 5M-15M
- Duration: 2-4 weeks
- Money-back guarantee badge
- Case studies
- "Request Proposal" form

**`/services/enterprise-partnership`** - Tier 3 details
- Price: Rp 50M-200M/year
- Custom quote
- Enterprise features
- "Schedule Call" form

---

### **Products Pages:**

**`/products`** - Digital products catalog

**Filters:**
- Product Type (Branded, Custom)
- Category (Blueprint, Guide, Toolkit)
- Price Range

**Product Cards:**
- Thumbnail image
- Product name
- Price
- Short description
- Rating & reviews count
- "Add to Cart" button

**`/products/[slug]`** - Individual product page
- Full description
- What's included
- Delivery time
- Sample preview
- Customer reviews
- Related products
- "Buy Now" button

**Bundle Page:**
- Complete OASIS Package
- All 4 products included
- Save 25% badge
- Total savings calculation
- "Buy Bundle" button

---

### **Portfolio Pages:**

**`/portfolio`** - Project showcase
- OASIS v3 case study
- Trinity Moat Framework
- Technologies used
- Results & metrics

**`/portfolio/oasis-v3`** - Detailed case study
- Problem statement
- Solution architecture
- Implementation details
- Results achieved
- Code samples
- Download whitepaper

---

### **Legal Pages (DOKU-Ready):**

**`/legal/privacy-policy`**
- Data collection practices
- Cookie usage
- Third-party services
- User rights (GDPR compliant)

**`/legal/terms-of-service`**
- Service terms
- Payment terms
- Refund policy
- Liability limitations

**`/legal/cookies-policy`**
- Types of cookies used
- Cookie purposes
- How to manage cookies

**`/legal/refund-policy`**
- Digital product refunds
- Service cancellation
- Money-back guarantees

---

## 🔐 Authentication Flow

### **Sign Up:**
1. User clicks "Sign Up"
2. Enter email + password
3. Email verification (optional)
4. Redirect to dashboard

### **Sign In:**
1. Enter email + password
2. Supabase Auth verification
3. JWT token stored in cookie
4. Access to protected routes

### **Protected Routes:**
- `/dashboard` - User dashboard
- `/orders` - Order history
- `/downloads` - Digital product downloads

---

## 💳 Checkout Flow

### **Product/Service Purchase:**

1. **User clicks "Buy Now"** on product
2. **Check authentication** - Redirect to login if needed
3. **Add to cart** (optional) or direct checkout
4. **Review order:**
   - Items list
   - Total amount
   - Customer info form

5. **Submit order:**
   - Call `create-order` API
   - Receive `payment_url` from DOKU

6. **Redirect to DOKU** payment page
7. **User completes payment** (credit card, bank transfer, QRIS, etc.)
8. **DOKU webhook** updates order status
9. **Redirect back** to success/failure page

10. **Success page:**
    - Order confirmation
    - Order number
    - Download links (for digital products)
    - Email confirmation sent

---

## 🧪 Testing

### **Local Development:**

```bash
# Run all tests
npm test

# Run type checking
npm run type-check

# Run linter
npm run lint
```

### **Manual Testing Checklist:**

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Service tier pages display
- [ ] Product catalog loads
- [ ] Contact form submits
- [ ] Newsletter signup works
- [ ] Authentication flow complete
- [ ] Checkout process works
- [ ] DOKU payment redirects
- [ ] Order confirmation displays

---

## 🚀 Deployment to Vercel

### **Option 1: GitHub Integration (RECOMMENDED)**

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/OASIS-PM-FRONT.git
git push -u origin main
```

2. **Connect Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import from GitHub
   - Select `OASIS-PM-FRONT` repository

3. **Configure Environment Variables:**
   - Add all variables from `.env.local`
   - Set `NEXT_PUBLIC_SITE_URL` to your domain

4. **Deploy:**
   - Click "Deploy"
   - Wait ~2 minutes
   - Your site is live!

5. **Custom Domain (Optional):**
   - Add custom domain in Vercel dashboard
   - Update DNS records
   - SSL automatically configured

---

### **Option 2: Vercel CLI (Mobile-Friendly)**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

---

## 🎯 SEO Optimization

### **Metadata:**
- Titles, descriptions for all pages
- Open Graph tags
- Twitter Card tags
- Schema.org markup

### **Performance:**
- Image optimization (Next.js Image)
- Code splitting
- Lazy loading components
- Caching strategies

### **Accessibility:**
- ARIA labels
- Semantic HTML
- Keyboard navigation
- Screen reader support

---

## 📊 Analytics & Tracking

Configure in `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=123456789
```

Events tracked:
- Page views
- CTA clicks
- Form submissions
- Product views
- Add to cart
- Purchase completed

---

## 🔧 Maintenance & Updates

### **Updating Content:**
- Service tiers: Update in Supabase database
- Products: Update in Supabase database
- Portfolio: Update in Supabase database
- Legal pages: Edit Markdown files in `/app/legal`

### **Adding New Pages:**
1. Create page in `/app` directory
2. Add navigation link in `Header` component
3. Update sitemap
4. Deploy

---

## 📞 Support

- **Documentation:** See `/docs` folder
- **Issues:** GitHub Issues
- **Email:** support@oasis-ai.com

---

**Frontend Version:** 1.0.0  
**Last Updated:** November 2025  
**Compatible With:** Next.js 14+, Supabase Client v2+
