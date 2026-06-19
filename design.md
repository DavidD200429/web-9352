# Design System — David Duarte Creatives

## Brand
- **Name:** David Duarte Creatives
- **Tagline:** Tu visión, nuestra creación.
- **Audience:** Small local businesses, individual entrepreneurs

## Colors
```css
--orange:       #FF6B00   /* Primary accent */
--orange-light: #FF8C3A   /* Hover states */
--orange-glow:  #FF6B0033 /* Glow effects */
--black:        #0A0A0A   /* Background */
--black-card:   #111111   /* Card backgrounds */
--black-border: #1E1E1E   /* Borders */
--white:        #FFFFFF
--white-muted:  #A0A0A0   /* Secondary text */
--gold:         #FFB830   /* Accent highlights */
```

## Typography
- **Display:** Bebas Neue (Google Fonts) — headings, hero
- **Body:** Poppins (Google Fonts) — body, UI text
- **Sizes:** xs/sm/base/lg/xl/2xl/3xl/4xl/5xl/6xl (Tailwind scale)

## Layout
- Single-page scroll
- Full-width sections
- Max-width container: 1200px, centered, px-6
- Asymmetric grid-breaking layouts

## Sections
1. Navbar (sticky, blurs on scroll)
2. Hero — split layout, David's photo left, big headline right
3. Stats bar — key numbers
4. Services — 3 animated cards
5. About — asymmetric layout with photo
6. Portfolio — masonry/grid
7. Testimonials — scroll carousel
8. CTA Banner — full-width orange
9. Contact — form + info
10. Footer

## Motion
- Framer Motion / CSS animations
- Staggered reveal on scroll (Intersection Observer)
- Floating particles in hero
- Card hover lifts + orange glow
- Smooth language switching (fade)
- Popup modals with scale-in animation

## Popups
- Welcome popup (after 3s)
- Quote request popup (triggered from CTAs)
- Success popup (after form submit)

## Languages
- ES (default), EN, FR
- Switcher in navbar
- All text via i18n object, no page reload
