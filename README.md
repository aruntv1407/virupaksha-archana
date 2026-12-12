# Sister Wedding Invitation

A premium wedding invitation website built with love for my sister's wedding, featuring event details, venue information, family welcome messages, and Rocky the Golden Retriever.

## Project Overview

Repository name: `sister-wedding-invitation`

This is a static wedding invitation site designed to be easy to clone, preview, and deploy on GitHub Pages, Vercel, or Netlify. The repository keeps the HTML at the root and separates styling, scripts, and assets into clean, deployment-friendly folders.

## Features

- Elegant hero section with invitation headline and wedding details
- Family welcome cards for the bride's family and groom's family
- Couple profile section with local portrait placeholders
- Live countdown timer
- Wedding event cards with dates, times, and venue labels
- Venue section with embedded Google Maps
- Rocky the Golden Retriever feature section
- Responsive layout with mobile navigation
- Footer credit: Made with ❤️ by the bride's little brother

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- SVG assets for lightweight placeholders

## Folder Structure

```text
wedding-invitation/
├── assets/
│   ├── images/
│   ├── bride-family/
│   ├── groom-family/
│   ├── rocky/
│   └── icons/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
├── README.md
├── .gitignore
└── LICENSE
```

## Local Preview

1. Clone the repository.
2. Open `index.html` in a browser, or serve the folder with any static server.
3. Confirm the following relative paths resolve correctly:
   - `css/style.css`
   - `js/script.js`
   - `assets/bride-family/bride_family.png`
   - `assets/groom-family/groom_family.png`
   - `assets/rocky/rocky.jpg`
   - `assets/images/bride-portrait.svg`
   - `assets/images/groom-portrait.svg`

## Deployment Instructions

### GitHub Pages

1. Push the repository to GitHub.
2. Open the repository settings.
3. Go to Pages.
4. Select the `main` branch and the root folder.
5. Save and wait for the site to publish.

### Vercel

1. Import the repository into Vercel.
2. Use the default static site settings.
3. Deploy from the repository root.

### Netlify

1. Create a new site from Git.
2. Connect the repository.
3. Leave the build command empty for a static deploy.
4. Set the publish directory to the repository root.

## Credits

- Designed for a sister's wedding invitation experience
- Rocky the Golden Retriever section included as a personal touch
- Footer credit: Made with ❤️ by the bride's little brother
- Google Fonts provided the typography used in the design

## Notes

- All image, stylesheet, and JavaScript paths are relative and GitHub-compatible.
- The project is static and does not require a build step.
- Update names, dates, venue details, and event copy in `index.html` as needed before publishing.

### Rocky the Golden Retriever
Rocky is a charming cartoon character that:
- Walks onto the screen with animation
- Wags his tail continuously
- Wears a royal-gold bow tie
- Has adorable SVG styling
- Displays a heartfelt message in a speech bubble
- Is surrounded by floating paw-prints

To customize Rocky's message, update the `.rocky-speech-bubble` content in HTML.

### Countdown Timer
The countdown timer:
- Automatically calculates time remaining
- Updates every second
- Displays days, hours, minutes, seconds
- Automatically stops on wedding day
- Uses 24-hour format

## 🔧 Troubleshooting

### Countdown shows 00:00:00
- Update the date in `script.js` to match your wedding date

### Images not showing
- Check image URLs are correct and accessible
- Ensure images are in the same folder or use full URLs
- Check browser console for errors

### Menu not working on mobile
- Ensure hamburger menu click event is firing
- Check that browser JavaScript is enabled
- Test on actual mobile device or use mobile emulator

### Animations not smooth
- Check if hardware acceleration is enabled in browser
- Try using Chrome for best performance
- Reduce animation duration if needed

## 📞 Support

For questions or issues:
1. Check the HTML/CSS/JavaScript files for comments
2. Verify all custom information is correctly entered
3. Test in multiple browsers
4. Clear browser cache and reload
5. Check browser console for errors

## 📄 License

This wedding invitation website is provided as-is for personal use. Feel free to customize and share with family and friends.

---

**Created with 💕 for your special day!**

Wishing you a beautiful wedding celebration! 🌹✨
