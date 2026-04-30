# URBAN DECAY - Indie Music & Street Art Festival

[![GitHub Pages](https://img.shields.io/badge/GitHub--Pages-181717?style=for-the-badge&logo=github)](https://rexdeus92.github.io/urban-decay)


An aggressive, avant-garde single-page website built with **Acid Brutalism** design principles.


**🌐 Live Demo:** [https://rexdeus92.github.io/urban-decay](https://rexdeus92.github.io/urban-decay)

## 🎨 Design Philosophy

This site intentionally breaks traditional web design rules:
- ❌ No grids, alignment, or proper spacing
- ❌ Overlapping elements and chaotic layouts
- ❌ High-contrast, eye-assaulting colors
- ✅ But still functional and accessible

## 🚀 Features

### Visual Design
- **Acid Color Palette**: Hot Neon Pink (#FF00FF), Toxic Lime Green (#39FF14), Pitch Black (#000000)
- **Grotesque Typography**: Massive Anton/Syne fonts with negative kerning
- **Newspaper Clipping Effect**: Jagged `clip-path` on artist images
- **Hard Borders**: 4px solid borders, no rounded corners
- **Blend Modes**: `mix-blend-mode: difference` for text over images

### Interactive Features

#### 1. Spray Can Cursor 🎨
- Custom SVG spray can replaces default cursor
- **Click + Drag** on the hero section to leave neon spray paint trails
- HTML5 Canvas particle system with physics (gravity, velocity)
- Automatically disabled on touch devices

#### 2. Safe Mode Toggle 🛡️
- Floating "BORED MODE" button in top-right corner
- Instantly disables all animations, marquees, and custom cursors
- Converts site to minimalist black-and-white layout
- Accessibility feature for users with photosensitivity

#### 3. Chaotic Artist Hover
- Hover over artist names in the lineup
- Their photocopy image detaches and follows your cursor
- Random offset creates unpredictable movement

#### 4. Glitch Ticket Buttons
- CSS `@keyframes` glitch effect on CTA buttons
- Random text-shadow manipulation (cyan/red)
- Triggers every 5 seconds for urgency

#### 5. Interactive SVG Map
- Custom hand-drawn style city map
- Hover over zones (Main Stage, Food Trucks, VIP, etc.)
- Jagged tooltips with zone information
- No Google Maps embed

#### 6. Anti-Corporate Form
- Inputs with only neon borders (no background)
- Focus states swap border colors
- Aggressive placeholder text
- "SEND IT TO THE VOID" submit button

## 📁 Project Structure

```
urban-decay/
├── index.html          # Main HTML with all sections
├── css/
│   └── style.css       # Complete Acid Brutalism stylesheet
├── js/
│   └── main.js         # All interactive JavaScript
└── README.md           # This file
```

## 🛠️ Setup & Usage

### Option 1: Direct Open
Simply open `index.html` in any modern browser.

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

### Option 3: VS Code Live Server
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## 📱 Responsive Behavior

| Breakpoint | Changes |
|------------|---------|
| Desktop (>768px) | Full chaos, custom cursor enabled |
| Tablet (768px) | Reduced overlapping, dialed-back floating elements |
| Mobile (<480px) | Minimal overlap, sticky CTA button, no spray cursor |

### Touch Device Optimizations
- Custom cursor disabled (uses system cursor)
- Spray paint canvas hidden
- Artist hover effect simplified
- Sticky "GET TICKETS" button appears

## ♿ Accessibility Features

1. **Safe Mode Toggle**: Disables all animations for users with photosensitivity
2. **Reduced Motion**: Respects `prefers-reduced-motion` media query
3. **Semantic HTML**: Proper heading hierarchy and ARIA labels
4. **Keyboard Navigation**: All interactive elements are focusable
5. **Print Styles**: Clean, minimal print stylesheet

## 🎯 Sections

1. **Hero**: Massive overlapping title, floating guitar/spray can, infinite marquee
2. **Lineup**: Irregular grid, newspaper clipping photos, masking tape effect
3. **Tickets**: Two-column brutal layout, instant color invert on hover
4. **Map**: Interactive SVG with 6 clickable zones
5. **Volunteer**: Anti-corporate form with aggressive copy
6. **Footer**: Standard footer with social links

## 🎨 CSS Variables

All theme colors are CSS custom properties for easy theming:

```css
:root {
    --acid-pink: #FF00FF;
    --acid-green: #39FF14;
    --pitch-black: #000000;
    --pure-white: #FFFFFF;
}
```

Safe mode overrides these variables to grayscale values.

## 🔧 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

**Not supported**: Internet Explorer (intentionally)

## 📝 Form Integration

The volunteer form currently logs to console. To connect to a backend:

```javascript
// In main.js, replace the simulated submission:
await fetch('/api/volunteer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
```

## 🎁 Easter Eggs

1. **Console Message**: Open DevTools for a special message
2. **Random Glitches**: Buttons glitch at random intervals
3. **Particle Physics**: Spray particles have gravity and decay

## 📄 License

Free to use for personal and commercial projects. Attribution appreciated but not required.

---

**URBAN DECAY FESTIVAL 2024**  
*AUG 24-26 | LOS ANGELES UNDERGROUND*

**THIS SITE WAS DESIGNED TO BREAK THE RULES.**
