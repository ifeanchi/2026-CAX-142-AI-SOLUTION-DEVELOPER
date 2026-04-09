# Flashcards App

A simple web-based flashcards application for learning and memorization.

## Features

- Interactive flashcards with questions and answers
- Toggle visibility of answers
- Clean, responsive design

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling for the app
- `storage.js` - LocalStorage persistence helpers
- `app.js` - JavaScript functionality
- `assets/` - Directory containing icon files

## Usage

1. Open `index.html` in a web browser or serve the folder with a local HTTP server.
2. Use the deck controls to create, edit, or remove decks and cards.
3. Click the "Flip" button or press `Space` to reveal the answer.
4. Type in the search box to filter cards by front or back text.
5. Clearing the search restores the full deck view.

## Customization

- Edit `index.html` to change the structure or layout.
- Modify `styles.css` for visual changes.
- Update `storage.js` to adjust persistence behavior.
- Update `app.js` for additional functionality or search behavior.

## Requirements

- Support multiple decks, where each deck contains cards with front and back text.
- Allow creating, editing, and deleting decks and cards.
- Implement study mode with card flipping, next/previous navigation, and shuffling.
- Enable search and filtering within a deck by keyword, with case-insensitive matching.
- Show match counts for filtered search results.
- Persist data using LocalStorage for decks, cards, and the last active deck.
- Restore deck state on reload without losing cards or the active deck.
- Avoid overwriting LocalStorage state incorrectly and keep search as a view-only filter.
- Ensure responsive layout and basic accessibility features like labels, focus management, and keyboard navigation.
- Provide a clean, readable user interface.

## Accessibility Features

This application is designed to be accessible to all users, including those using assistive technologies:

### Keyboard Navigation
- **Arrow Keys**: Navigate between cards (Left/Right)
- **Space**: Flip current card to reveal answer
- **S**: Shuffle deck to random card
- **Tab**: Navigate between interactive elements
- **Enter/Space**: Activate buttons and select deck items
- **Escape**: Close modals and dialogs

### Screen Reader Support
- Semantic HTML structure with proper heading hierarchy
- ARIA labels and descriptions for all interactive elements
- Live regions (`aria-live`) announce card changes, validation errors, and operations
- Meaningful alternative text for images
- Form validation messages announced to screen readers
- Status announcements for navigation and deck operations

### Visual Accessibility
- **Focus Indicators**: Clear blue outline on keyboard focus for all interactive elements
- **Color Contrast**: WCAG AA compliant color contrasts (4.5:1 or higher for text)
- **High Contrast Mode**: Support for `prefers-contrast` media query
- **Reduced Motion**: Respects `prefers-reduced-motion` user preference to minimize animations
- **Touch Targets**: All buttons have minimum 44×44px touch target area for mobile users
- **Clear Button Labels**: Descriptive labels and ARIA labels for all buttons

### Form Accessibility
- **Labels**: Proper `<label>` elements connected to form inputs
- **Required Fields**: Clearly marked with asterisks and aria-labels
- **Help Text**: Descriptive text provided via `aria-describedby`
- **Error Messages**: Validation errors announced to screen readers
- **Focus Management**: Forms auto-focus on first input when opened

### Modal/Dialog Accessibility
- **Semantic Roles**: Dialogs properly marked with `role="dialog"` and `aria-modal="true"`
- **Focus Trap**: Focus trapped within modal (Tab cycles through modal controls)
- **Escape Key**: Close modals with Escape key
- **Label Association**: Each modal labeled with `aria-labelledby`
- **Body Scroll**: Prevented when modal is open to avoid confusing scrolling

### Navigation & Structure
- **Skip Link**: Keyboard users can skip to main content
- **Semantic HTML**: Uses `<header>`, `<nav>`, `<main>`, `<footer>` for proper document structure
- **Heading Hierarchy**: Proper h1-h3 structure for page outline
- **List Semantics**: Deck list uses proper `<ul>` and `<li>` elements

### Status & Feedback
- Live announcements for all major user actions:
  - Card navigation updates
  - Deck/card creation, update, deletion
  - Search results
  - Error messages with priority level

## Testing Accessibility

To test the accessibility features:
1. Use keyboard-only navigation (disable mouse)
2. Test with screen readers like NVDA (Windows), JAWS (Windows), or VoiceOver (Mac/iOS)
3. Use browser DevTools to check focus indicators and ARIA attributes
4. Test with browser zoom at 200% for magnification compatibility
5. Use browser's "Inspect" to review semantic HTML structure

## Reflection

- AI saved time in the setting up the whole project structure, the Html skeleton.
-  AI bug I identified was some of the button as not functioning properly, I had to re-prompt the ai agent to identify the issue and fix it
- made sure application does not crash because of "Null"
- check accessibility improvements added so far in accessibility section here
- gave the the Agent a screen shot of the result/output and re-prompt for improvements