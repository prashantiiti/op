You are working on the Brokers page of my Next.js (App Router + TypeScript) website called AAVAS.

IMPORTANT: Do NOT redesign the entire page from scratch. The page already has working broker cards, routing, filtering logic, and a consistent premium dark-green design language. Your job is to improve the page, restore the missing search functionality, and prepare it for backend integration.

The current implementation accidentally removed the search section. That is incorrect.

Overall Goal

Create a premium broker discovery page similar to Housing.com, MagicBricks, and NoBroker, while maintaining the existing AAVAS branding.

Use the existing dark theme, green accents, typography, spacing, and animations.

Do NOT change the overall design language.

Page Structure

The final page should appear in this exact order:

Hero Section
Broker Search Section
Top Brokers Across India
Popular Cities
Search Results (only after searching)
Become a Broker CTA
Existing Registration Modal

Do not change this order.

1. Hero Section

Reduce the height of the hero section.

Currently there is too much empty space between the title and the next section.

Reduce vertical padding by around 35%.

Keep:

Verified Professionals label
Main heading
Description

Do not remove any of them.

2. Broker Search Section (Restore This)

Immediately below the hero section, create a premium search card.

This section must always be visible.

It should NOT disappear.

The card should contain:

State Dropdown
Searchable dropdown
Lists all available states
City Dropdown
Disabled until a state is selected
Automatically updates based on state
Search Button

Large primary button

Icon:

🔍

Text:

Search Brokers

Desktop Layout:

State ▼

City ▼

Search Brokers 🔍

Mobile Layout:

Stack vertically.

Search Behaviour

User can search by

State only
State + City

When Search is clicked:

Display every broker matching that location.

Do NOT remove the existing filtering logic.

Reuse and improve it.

Search Results

Only appear after Search is clicked.

Heading example:

"24 Verified Brokers in Mumbai"

Below that show premium broker cards.

If zero brokers exist:

Display an elegant empty state.

Message:

"No verified brokers found in this location."

Button:

Become the First Broker

Clicking it should open the existing registration modal.

3. Broker Cards

Keep the existing cards but improve them.

Each broker card should contain:

Broker Photo

(placeholder image if unavailable)

Verified Badge

Broker Name

City

State

Years of Experience

Specialization

Languages Spoken

Properties Listed

Rating

Reviews

View Profile button

Contact Broker button

Hover animation:

Lift slightly

Glow border

Subtle shadow

Smooth transition

4. Top Brokers Across India

Immediately below the Search Section.

This section should always remain visible.

Do NOT move it elsewhere.

Display only the highest-performing brokers.

Ranking should be based on:

Highest Listings

Each card should include:

🏆 Rank

Photo

Verified Badge

Broker Name

City

State

Experience

Listings

Rating

Reviews

Specialization

Top Performer ribbon

Buttons:

View Profile

Contact

Desktop:

3-column grid

Tablet:

2-column grid

Mobile:

1-column grid

5. Popular Cities Section

Below Top Brokers.

Heading:

Find Brokers by Popular City

Create beautiful city cards.

Cities:

Mumbai

Delhi

Bengaluru

Hyderabad

Pune

Ahmedabad

Chennai

Kolkata

Jaipur

Each card contains:

City Image

City Name

Number of Brokers

Arrow Icon

Hover animation

Clicking a city should automatically perform a search for that city.



7. Search Experience

Improve the UX.

Add:

Loading skeleton while searching

Smooth fade animation

Auto-scroll to results

Keep selected filters after search

Clear Filters button

Search Again button

8. Mobile Optimization

Everything must be fully responsive.

Search fields become vertical.

Buttons become full width.

Cards resize properly.

No horizontal scrolling.

Spacing should remain clean.

9. Future Backend Compatibility

The current broker list is hardcoded.

Refactor the page so that it can easily consume data from Supabase or any backend later.

Create reusable interfaces.

Keep filtering logic modular.

Avoid tightly coupling UI with mock data.

10. Existing Features That MUST NOT Be Removed

Do NOT remove:

✔ Existing routing

✔ Existing broker profile links

✔ Existing filtering logic

✔ Existing registration modal

✔ Existing dark theme

✔ Existing animations

✔ Existing responsive behavior

Improve them instead.

11. Code Quality

Use:

TypeScript
Reusable React components
Clean architecture
Proper interfaces
Good naming conventions
Minimal code duplication

Do not introduce unnecessary libraries.

12. Visual Design

The page should feel premium and modern.

Inspiration:

Housing.com
MagicBricks
Airbnb
Apple
Linear

Design principles:

Glassmorphism
Rounded corners
Soft shadows
Elegant hover animations
Smooth transitions
Consistent spacing
Premium typography
Green accent colors matching AAVAS

The page should immediately communicate trust, professionalism, and high-end real estate services.

Final Requirement

Do not replace the page with a completely different layout.

Instead, enhance the existing implementation while restoring the missing search functionality and making the Brokers page production-ready. The final result should feel like a premium real estate broker directory with excellent UX and a clean, scalable codebase suitable for future Supabase integration.