# Mi Rinconcito Colombiano

The new website for **Mi Rinconcito Colombiano**, an authentic Colombian restaurant at 405 SE Bishop Blvd #3, Pullman, WA.

Current site: https://www.mirinconcitocolombianowa.com/

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project layout

```
src/
  app/            # routes, layout, global styles
  lib/
    restaurant.ts # name, address, phone, hours, menu: edit restaurant info here
public/           # images and static assets
```

## To do

- [ ] Full menu (only the three "Popular Items" are public on the current site)
- [ ] Logo, food photos, and brand colors and fonts from the owner
- [ ] Social media links
- [ ] Confirm hours (Monday closed?) and the online ordering link
- [ ] Pages: Menu, About/Story, Contact
- [ ] Deploy (e.g. Vercel) and point the domain
