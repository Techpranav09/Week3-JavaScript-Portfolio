# Pranav Sonawane — Week 3 JavaScript Portfolio

This project extends the Week 2 responsive CSS portfolio with three JavaScript interactions.

## Files
- `index.html` — portfolio structure and contact form
- `style.css` — responsive styling, light/dark themes and interaction states
- `script.js` — theme toggle, contact-form validation and back-to-top behavior
- `screenshots/` — browser captures showing the three JavaScript features

## Run the project
1. Download or extract this folder.
2. Keep `index.html`, `style.css` and `script.js` in the same folder.
3. Open `index.html` in Chrome, Brave or Edge.
4. Internet access is only needed for the optional Google Fonts; system font fallbacks are provided.

## JavaScript features
1. **Dark/light mode:** The theme button toggles a CSS class on the page. The selected theme is saved in `localStorage`, so it remains selected after refresh.
2. **Contact form validation:** A submit event checks that all fields are completed and uses the email input's built-in validity check. It displays a clear error for missing or incorrectly formatted details. A successful check displays a local demo message; no email is sent to a server.
3. **Back to top:** A scroll event reveals the floating button after the page is scrolled down. Clicking it smoothly returns the visitor to the top.

## JavaScript learning reference
MDN: https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Adding_interactivity
