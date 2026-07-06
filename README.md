# Indē Wild — "Dew That Lasts" Campaign Site

A full 360° speculative launch microsite for Indē Wild's Dewy Lip Treatment,
built with **React + Tailwind CSS + Framer Motion**.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

Requires Node 18+.

## Structure

```
src/
  App.jsx                  # assembles all 18 sections in order
  index.css                # design tokens + reusable utility classes
  components/
    Loader.jsx              # cream loader → "Dew That Lasts" → fade into hero
    Navbar.jsx               # sticky nav with scroll-spy
    Footer.jsx
    BackToTop.jsx
    Reveal.jsx               # shared scroll fade-in/slide-up wrapper
    SectionHeader.jsx        # shared eyebrow + heading + subheading block
    ImagePlaceholder.jsx     # editable image slot (click / drag-drop replace)
    VideoPlaceholder.jsx     # editable 16:9 video slot with custom controls
    MasonryGallery.jsx       # self-rebalancing masonry grid of ImagePlaceholders
    FlipCard.jsx             # click-to-flip interactive card
    InteractiveProduct.jsx   # hover: tilt, floating shadow, glow, reflection sweep
    sections/
      Hero.jsx
      AboutLaunch.jsx
      BrandStory.jsx
      ConsumerInsight.jsx
      BigIdea.jsx
      CampaignFilm.jsx
      Gallery.jsx
      ProductBenefits.jsx
      SocialLaunch.jsx
      RetailExperience.jsx
      EmailCampaign.jsx
      PRLaunch.jsx
      OOHCampaign.jsx
      Merchandise.jsx
      Timeline.jsx
      SuccessMetrics.jsx
      Reflection.jsx
      CampaignInWild.jsx
```

## Design system

- **Palette** — cream (#F8F3EE) base, travertine-toned beige, deep berry red
  (#7A1F2B), forest green (#2F4635), warm gold (#C9A24B), ink (#2B2622) text.
- **Type** — Fraunces (display serif) for headlines, Inter (sans) for body copy
  and UI labels.
- **Motion** — page-load sequence (Loader), scroll-triggered fade/slide reveals
  on every section (`Reveal.jsx`), hover lift on cards, a signature tilt +
  glow + reflection interaction on the product (`InteractiveProduct.jsx`).
- **Images/video** — every asset in the site is an editable placeholder
  (`ImagePlaceholder` / `VideoPlaceholder`). Click or drag a file onto any of
  them to swap in a real asset; masonry grids rebalance automatically around
  the new aspect ratio.

## Notes

All copy is original (no lorem ipsum). Every one of the 18 requested sections
is fully designed — none are stubbed or simplified. This is a speculative
student/portfolio concept project; no real product, retailer, or creator
partnership is implied.
