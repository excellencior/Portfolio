# Portfolio

This is my personal space for research, software projects, photography, and the work behind them. I built the site as a small publishing system: content can evolve through a private editor, while the public experience stays fast and easy to explore.

![Illustrated architecture of the portfolio, from visitors and the private editor through the application backend to its content and media services](docs/architecture.svg)

## The architecture behind the experience

**One application, two experiences.** Visitors see a React site built with Vite. Behind it is a private editor for updating publications, projects, academic history, and the bio. Express serves the built site and gives both experiences a single place to request content.

**Publishing with a clear boundary.** The browser talks to my backend, which handles access to Supabase. Admin sign-in is verified with Google, and edits require a short-lived application token. After a change, the backend clears its content cache so the next public request can pick up the new version. Images used in the edited content are stored in Supabase Storage.

**Fast reads that remain useful when a service has a bad moment.** Public content and photography have separate in-memory caches. ETags let repeat requests avoid downloading unchanged data; if a refresh fails, the server can return the last cached result. The site also compresses responses and gives built assets appropriate browser cache lifetimes.

**Media follows its own path.** Photography is served from Cloudinary through signed image URLs, with the gallery refreshing those links in the background. The contact form goes through the backend to email, keeping service credentials on the server.

The result is a portfolio I can maintain as my work changes, with deliberate choices around access, speed, and reliability.

<sub>Built with React, Vite, Express, Supabase, Cloudinary, and Google sign-in. Explore the [client](client/src) and [server](server/) code.</sub>
