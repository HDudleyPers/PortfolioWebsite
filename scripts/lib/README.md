# Browser helpers and API calls

Put reusable API request functions, data formatting, and other non-UI helpers
here. These files run in the visitor's browser, so their contents are public.

Use browser `fetch` for public API calls. APIs must allow browser access via
CORS. Requests needing secret keys belong in a backend, not this folder.

When fetching local files, paths are relative to the HTML page URL, not the
JavaScript file. From the current pages, a data URL starts with `../data/`.
Alternatively, use `new URL('../../data/example.json', import.meta.url)` in
a helper located in this folder to resolve a URL relative to that helper.
