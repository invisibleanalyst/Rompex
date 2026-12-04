# Ropex website

Static site generated with Node.js. Run `npm run build` and serve `dist/` from the root of a static host. For local review, use `python3 -m http.server 8000 --directory dist`.

## Deployment

For new Cloudflare Pages projects, select `main` as the production branch. Use `npm run build` as the build command and `dist` as the output directory. The normal build includes the same campus photography and university marks as the reference build. Image files are served directly from `public/media`. Photo source links are listed at `/image-credits/`; the full asset manifest is `media.json`. University marks identify institutions and do not imply a partnership.

## Content and contact

Add up to five approved testimonial records to `testimonials` in `content.mjs`, with `quote`, `name`, and optional `context`. The homepage omits the section while the list is empty.

WhatsApp opens a conversation with the messaging number. The calling number uses a telephone link. The enquiry form sends to Ropex Enquiries on Formspree. Set the Formspree environment variable to use a different endpoint. A configured Typeform link takes precedence over the default endpoint when no Formspree override is set. Free consultations use Ropex International's Cal.com event. The optional booking URL settings override that event or add an agency event.

Configure the optional public URLs as Cloudflare Pages environment variables and redeploy.

| Variable | Purpose |
| --- | --- |
| `ROPEX_FORMSPREE_URL` | Formspree endpoint for the built-in enquiry form |
| `ROPEX_TYPEFORM_URL` | Hosted inquiry form |
| `ROPEX_CAL_STUDENT_URL` | Student consultation event |
| `ROPEX_CAL_AGENCY_URL` | Agency call event |
| `ROPEX_INSTAGRAM_URL` | Instagram profile |
| `ROPEX_LINKEDIN_URL` | LinkedIn page |
| `ROPEX_FACEBOOK_URL` | Facebook page |
