# Contact form

Without settings, **Send** opens the visitor's email app with the message ready. To send from the site, set three EmailJS values in `.env.local` and in the hosting settings, then build again:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

They are in the EmailJS dashboard. They are public by design and reach the browser; never put the EmailJS private key here. Limit the allowed domains in EmailJS to hts-hanin.com.

The template receives `first_name`, `last_name`, `email`, `phone`, `subject` and `message`. The previous site's code is not in this repo, so check that the template uses these names.
