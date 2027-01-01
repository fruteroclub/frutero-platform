# Builder registrations before the platform API

`apps/club-web` has a registration form at `/registro`. A small Worker in the same app receives it and saves it in a Cloudflare D1 database that holds only registrations. The rest of the magazine stays static files.

This is a temporary exception to ADR 0003, which says that an app never touches the database. That rule protects the platform database. This one is an inbox with one table. No other product reads it, and no public page shows it.

- **Spam:** a hidden field that only bots fill in, and a limit of five registrations a minute from one address. No outside service. Add Cloudflare Turnstile if spam still arrives.
- **Staging and production have separate databases.** Tests use a local D1 database.
- **The end:** when the platform API accepts Builder Profiles, the form sends to the API, the registrations move there, and this database and the Worker code are deleted.

## Considered Options

- **Keep the registration by email.** Rejected: the button does nothing for a person without an email app, and each registration is copied by hand.
- **Wait for the platform API.** Rejected: sign-in and the schema come first, and the magazine is already public.
- **An outside form service.** Rejected: one more company would receive personal data.
