# Samarth Makol: resume website

Live at https://samarthmakol.github.io

A one-page resume made with HTML and CSS only, with no JavaScript and no framework. Zetrahedron, the interview channel I founded, is named like a tetrahedron: a solid with four triangular faces. When the page opens, a gold tetrahedron unfolds into its flat net. My photo is the base, and the other three faces link to my venture, my education and my leadership work. At the end of the page, the solid folds shut again.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The content and its structure |
| `style.css` | All of the styling, in 17 numbered sections |
| `samarth-makol.webp` | The photo |
| `favicon.svg` | The icon in the browser tab |
| `preview.jpg` | The picture that appears when the link is shared |

## Design choices

- **Colour.** Blue-green and gold sit opposite each other on the colour wheel, so they are complementary. Dark blue-green gives trust. Gold is kept for the solid, the buttons, the figures and the three offers.
- **Font.** Schibsted Grotesk, a typeface made for a news company, which suits an interview channel. One family is used throughout, from regular text to heavy headings.
- **Shape.** The angle of the triangle, 60 degrees, is repeated in the buttons, the steps of an episode, the cards and the graph paper.
- **Layout.** On a laptop, each section has its heading on the left and its content on the right. On a phone, everything is in a single column.

## CSS concepts and where they are used

| Concept | Where in `style.css` |
| --- | --- |
| Element selectors | Section 2 |
| Class selectors, with several classes on one element | Section 3 |
| ID selectors | Sections 4, 5 and 14 |
| Descendant and child selectors | Sections 8 and 13 |
| Pseudo-classes and pseudo-elements | Sections 2, 3 and 9 |
| Specificity: an ID beating a class | Section 9, where `#episodes` overrides `.section` |
| `display`: block, inline, inline-block, none | Sections 7, 10, 14 and 4 |
| Flexbox | Section 4, the navigation bar |
| Grid | Section 10, the calendar of 31 columns |
| `position`: relative and absolute | Sections 5, 6 and 9 |
| `position`: sticky | Section 4, the bar, and section 15, the section headings |
| Cards | Section 11, the main award, and section 14, the three offers |
| Transforms and animation | Sections 6 and 14 |
| Media queries for phones, tablets and laptops | Section 15 |
| `float` and `clear`, in the printed version | Section 17 |
