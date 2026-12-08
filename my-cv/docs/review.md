cat > docs/review.md << 'EOF'
# Code Review

I read every line of index.html, css/style.css and js/script.js.

## Three things the code does that I understand

1. **Semantic HTML structure.** index.html uses header, nav, main, section and footer instead of only div tags. Each section matches one "##" heading from my cv.txt. This makes the page easier to read for people, search engines and screen readers.

2. **Responsive design with a media query.** In style.css, the layout is centered with a max-width of 800px. A media query (@media with max-width) changes the spacing and font sizes on narrow screens, so the page stays readable on a phone.

3. **Dark mode toggle with JavaScript.** script.js listens for a click on the toggle button (addEventListener). When I click it, it adds or removes a "dark" class on the body (classList.toggle). The CSS then changes the colors for that class. The colors are CSS variables, so only the variable values change.

## One thing I had to look up

I had to look up CSS variables (for example --bg-color and var(--bg-color)). I learned that they are defined once in :root and reused everywhere, so changing the theme only needs new values in one place.

## My own change

I changed the accent color by hand in css/style.css, without the AI agent, and committed it separately.
EOF
