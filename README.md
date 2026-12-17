# MJ Realty website

The website for MJ Realty (land and property, ECR Chennai) and its building arm, MJ Builders. It is in English and Tamil. There is no database or login: all content lives in files inside `src/data`.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev      # work on it at http://localhost:3000
npm run build    # production build, also prints what is left to do before launch
npm start        # serve the production build
```

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, domain, proprietor's note, menu | `src/data/site.ts` |
| Land for sale | `src/data/land.ts` |
| Homes | `src/data/projects.ts` |
| Client words | `src/data/testimonials.ts` |
| Places on ECR, document list, buyer questions | `src/data/guide.ts` |
| Buying and building steps | `src/data/steps.ts` |
| Photos | `src/data/photos.ts` and `public/photos` |
| Colours and text sizes | `src/app/globals.css` |

Text is written as `bi("English", "தமிழ்")`, so both languages stay side by side.

## Add land

1. Put the photo in `public/land`, about 2000px wide.
2. Add an entry to `landParcels` in `src/data/land.ts`:

```ts
{
  slug: "neelankarai-plot",
  name: bi("Plot near the beach", "கடற்கரைக்கு அருகில் மனை"),
  location: bi("Neelankarai", "நீலாங்கரை"),
  cents: 6,
  status: "Available", // or "Under offer" or "Sold"
  note: bi("One short line about it.", "ஒரு சிறு குறிப்பு."),
  photo: { src: "/land/neelankarai-plot.jpg", alt: "What the photo shows" },
}
```

The first three entries that are not sold also appear on the homepage. Square feet are worked out from cents.

## Add a home

1. Put the photos in one folder, `public/projects/<slug>/`.
2. Copy an entry in `src/data/projects.ts`, change the details, and remove `sample: true`.

The home's page, the listing and the sitemap update on their own. `featured: true` puts it on the homepage.

**RERA:** a home that is Ongoing or Upcoming needs its registration. Add `rera: { number, qr, url }` and it shows at the top right of the page. If it is missing, the build prints a warning.

## Replace the sample content

Entries with `sample: true` are made up. They show a "Sample" tag, and sample homes are hidden from search engines. Photos with `stock: true` show "Representative image". Use your own photos without that flag and the caption goes away.

## Appointment form

By default the form writes a WhatsApp message that the visitor sends. To use Tally instead:

1. Make the form at tally.so, with a hidden field named `project`.
2. Copy the ID from its link, `tally.so/r/<ID>`, into `tallyFormId` in `src/data/site.ts`.

## Google Analytics

Put the GA4 ID (`G-...`) into `gaId` in `src/data/site.ts`. It records `appointment_request`, `whatsapp_click` and `call_click`. The privacy page updates itself. Check whether you need a cookie notice before turning it on.

## Put it online with Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose "Add New Project" and pick the repository. The default settings work.
3. Connect the domain in Vercel, then set `domain` in `src/data/site.ts` (for example `"example.com"`) and push again.

Until `domain` is set, the site tells search engines to stay away.

## Before launch

**Replace**

- 4 sample land listings and 4 sample homes
- 3 sample client quotes
- 23 stock photos
- The proprietor's photo: the current one is a 576px phone picture. A portrait taken at a site or the office would look much better.

**Add, if you have them** (nothing shows on the site until you do)

- Office address, domain, Instagram link, Tally ID, GA4 ID
- RERA details

**A. Manickam to confirm**

- The note in quotation marks. Then set `noteApproved: true` in `src/data/site.ts`.
- 35+ years of experience
- That 86809 96677 is also the WhatsApp number
- "We take on a few properties at a time"
- "One person who handles it from the first visit to the registration"
- "When you call MJ Realty, you speak to the person who runs it"
- Buying steps: walking the boundary together, giving copies of the papers before payment, staying until registration
- Building steps: cost agreed before work starts, regular site visits, a walk through every room before the keys
- Stone, wood and lime plaster as the materials MJ Builders likes to use
- That ECR is the main area

**A property lawyer to check**

- `src/data/guide.ts`: the document list and the answers on NRI purchases, coastal rules and RERA
- The privacy page
- How RERA advertising rules apply to each listing

**A Tamil speaker to check**

- All Tamil text, including the spelling of names

## Sources for the buyer's guide

- Places: Wikipedia pages for East Coast Road, Neelankarai, Covelong, Mamallapuram and DakshinaChitra
- NRI purchases: [RBI FAQ](https://www.rbi.org.in/Scripts/FS_FAQs.aspx?Id=117)
- Documents: [SOBHA](https://www.sobha.com/blog/documents-required-land-registration-tamil-nadu/), [PropertyWala](https://propertywala.com/blog/how-tos/chennai-property-documentation-essential-papers-every-buyer-must-verify), [Citizen Matters](https://citizenmatters.in/list-documents-to-check-while-buying-property-in-chennai/)
- Coastal zone: [Wikipedia](https://en.wikipedia.org/wiki/Coastal_Regulation_Zone)
- RERA: [PropNewz](https://www.propnewz.com/blog/verify-tnrera-registration-chennai-buyers-2026-08-12), [India Law](https://www.indialaw.in/blog/real-estate/rules-for-real-estate-advertisements/)

Most of these are secondary sources, which is why the lawyer's check matters.

## Photo credits

The stock photos are from [Unsplash](https://unsplash.com/license), free for commercial use. None of them shows MJ Builders' work.

| Photographer | Files in `public/photos` |
| --- | --- |
| Alef Morais | house-long-roof, house-stone-pillars, house-palms, house-stone-walls, living-room |
| Zoshua Colah | plots-aerial, beach-aerial |
| Clay Banks | bedroom, kitchen |
| Alfred Quartey | red-earth-road |
| Antonio Araujo | palm-grove |
| pasindu uthpala | open-land |
| Michael Navarro | fenced-road |
| Impressions PKD | fields-aerial |
| Shawn | house-pool |
| Tim Schmidbauer | house-white-frame |
| Luis J. Corniel | kitchen-island |
| Alex Shu | staircase |
| Adem Percem | stone |
| Hansel Gonzalez | wood |
| Maxim Simonov | plaster |
| Daniel McCullough | drawings |
| Random Institute | columns |
