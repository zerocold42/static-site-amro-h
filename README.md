# My Static Site

## Project Description

A simple personal static web page built with HTML, CSS, and Vanilla JavaScript. It displays personal information (`h1` and `p`) and includes a contact form (`#contact-form`) with client-side validation.

## Files Structure

- `index.html`: Builds the page structure with an `h1` heading, a bio paragraph, a `#contact-form` (`name` and `email` text inputs, `<small>` error placeholders, and a submit button), and a `#result` container.
- `style.css`: Styles the page layout, button `:hover` states, `.error-message` and `#result` colors, and keeps the layout responsive at `375px` width without horizontal scrolling.
- `script.js`: Intercepts form submission without reloading the page, validates inputs, displays error messages in `<small>`, and outputs confirmation in `#result`.

## How to Run

1. **Direct Browser:** Open `index.html` directly in any web browser.
2. **Local Server:** Run `python3 -m http.server 8000` in the project folder and visit `http://localhost:8000`.

## Form Event Flow (What Happens on Submit)

1. **Listen & Prevent Reload:** `script.js` listens for the `submit` event on `#contact-form`, logs `event` to the console, and calls `event.preventDefault()` to prevent page reload.
2. **Reset & Read Values:** Clears old messages in `#name-error`, `#email-error`, and `#result`, then reads and trims `name` and `email` values.
3. **Validate Inputs:** Checks that `name` is not empty, and `email` is not empty and includes `@` and `.`. Invalid fields show errors in their `<small>` elements.
4. **Display Result & Reset:** When valid, displays a confirmation message inside `#result`, clears the inputs via `form.reset()`, and returns focus to `#name` via `nameInput.focus()`.
