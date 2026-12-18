# KM Pamper Parties - What we know

Reference material about the business, the current website and the content available for the new one. Grows as the client answers questions. The build spec is in [REQUIREMENTS.md](REQUIREMENTS.md).

Sources: audit of https://kmpamperparties.co.uk/ on 25 Sep 2026, the client's own homepage design, photos supplied, and the client's list of corporate customers. Items marked **TBC** need confirming with the client.

## 1. The business

**Trading names:** KM Pamper Parties · Holistic Therapy Team · "Massage, Beauty & Wellbeing Services". Updated by Kathleen on 5 Oct 2026 (prototype feedback): "KMP Pamper Parties" is now the main displayed brand name across the new website; the web address and email keep "KM". "22+ years" refers to her own experience, not the age of the business, and she is not to be called "co-founder". Earlier, on 4 Oct 2026, she had said the business and website would remain "KM Pamper Parties / Holistic Therapy Team – Wellbeing Services"; "KMP Pamper Parties" is used specifically for the new merchandise and event branding, with the lotus in the KMP logo (see section 9). Co-founded by KM (Kathleen), who is the therapist named in every review.

**What they do:** Mobile massage, beauty and wellbeing treatments delivered at the client's location. Two audiences, one team.

1. **Corporate / workplace wellbeing**: on-site chair massage and wellbeing treatments for businesses, universities, colleges, conferences and events. Delivered as one-off wellbeing days, larger multi-therapist events, or **recurring programmes** (monthly or fortnightly visits are common). Current site offers two formats: **desk massage** (short, at the employee's desk) and **seated chair massage** (therapist brings a chair; needs a small, ideally secluded space). Corporate quotes are based on number of staff and time per person.
2. **Pamper parties and special occasions**: hen parties, birthdays, baby showers, girls' nights in, Mother's Day, couples ("Time Out for 2"), pregnancy massage, gift vouchers. Delivered at the client's home, holiday accommodation or venue. Additional therapists available for larger parties.

Individual mobile appointments are also offered (implicit on current site; reviews mention couples booked at a Forest Holidays cabin at Sherwood Pines).

**Where:** East Midlands. Nottingham, Derby, Leicester headline everywhere. The corporate page lists 15 areas covered: Leicester, Lincoln, Grantham, Boston, Nottingham, Mansfield, Kettering, Melton Mowbray, Derby, Chesterfield, Worksop, Hinckley, Northampton, Loughborough, Corby. Mobile service; the team comes to the client.

**Credentials:**
- Established over 22 years (client's design). Not stated on the current site.
- Team of 20+ therapists (per group photo). Current site says "team" and "additional therapist available for larger parties".
- Fully insured (client's design). Current site says "fully qualified" and "highly trained" but not "insured".
- 5.0 rating from 7 Google reviews (verified on current site via Trustindex widget).
- Current site claims "our award-winning Pamper Parties East Midlands service". **TBC:** which award, and whether it can be cited.

**Corporate clients:** see section 7, social proof.

## 2. Contact details

| Channel | Current site | Client brief | Use in build |
|---|---|---|---|
| Phone | 07891 652 750 | TBC | Use 07891 652 750, confirm with client |
| WhatsApp | Button only, number hidden | TBC (placeholder 07700 900123 in prototypes) | Confirm it's the same 07891 number, then deep-link to wa.me/447891652750 |
| Email | info@kmpamperparties.co.uk | TBC (placeholder hello@) | Use info@, confirm with client |
| Facebook, Instagram, LinkedIn | Not found | TBC | Get URLs from client |
| Twitter/X | Not found in this audit | Brief says @kmpamperparties exists | Confirm whether still active; drop if not |

**Google Business place ID:** ChIJPbNj01L5gS4R5uGWW4tK2kU
- Listing name on Google: "KM Pamper Parties" (checked 19 Oct 2026, ID still valid). Numeric CID 5033417495937475046.
- Reviews (read): https://search.google.com/local/reviews?placeid=ChIJPbNj01L5gS4R5uGWW4tK2kU (the link used on the site since 19 Oct 2026)
- Write a review: https://search.google.com/local/writereview?placeid=ChIJPbNj01L5gS4R5uGWW4tK2kU
- Maps place page: https://www.google.com/maps/search/?api=1&query=KM%20Pamper%20Parties&query_place_id=ChIJPbNj01L5gS4R5uGWW4tK2kU
- Avoid the old `maps/place/?q=place_id:` form: it opened Maps with "No results found" for Adam on 19 Oct 2026 even though the ID is valid.
- Write a review: https://search.google.com/local/writereview?placeid=ChIJPbNj01L5gS4R5uGWW4tK2kU

## 3. Current website

**Platform:** WordPress with Elementor 4.3 and WP Rocket caching. Footer reads "Copyright © 2024 | KM Pamper Parties" and "Website hosted by Vitty". Google Site Kit installed, so there is likely an existing Analytics / Search Console property to carry over.

**Pages and navigation:** Home · Massage and Beauty Treatments · Pamper Parties · Corporate Massage · Testimonials · Blog · Contact.

| Page | URL |
|------|-----|
| Home | / |
| Treatments | /massage-and-beauty-treatments/ |
| Pamper parties | /pamper-party-packages/ (nav links to /pamper-parties/) |
| Corporate | /corporate-massage/ |
| Testimonials | /testimonials/ |
| Blog | /blog/ |
| Contact | /contact/ |

**Current SEO baseline:**
- Title: "Pamper Parties & Corporate Massage | East Midlands Experts"
- Description: "Mobile pamper parties, corporate massage, hen do treatments & beauty services across the East Midlands. Book professional, relaxing sessions at home or work."
- Sub-page titles follow "Pamper Party Packages East Midlands | KM Pamper Parties" and "Corporate Massage East Midlands | Workplace Wellbeing".

**Visual style today:** fonts Cormorant (headings), Roboto, Roboto Slab and Lato. Dominant colours are an olive gold (#897600), a bright pink (#fa9fff), off-white (#f8f6f1) and grey text (#54595f). Imagery is generic stock spa photography (hot stone, facial, back massage) plus a couple of real photos from 2023 (couples massage, mother and daughter) and one 2025 photo of a chair massage in an office. Logo file is a small square "Group-1" PNG.

**Existing brand assets:** pink, gold, navy, lotus/heart motif, "Holistic Therapy Team" wordmark. Real photography supplied by the client: team photo at the Hakim Group wellbeing day (six therapists, thumbs up), full-team group photo (20+) seated in a conference hall, two therapists beside a pink "Massages" sign at a client's offices, two therapists outside a branded hospitality truck at a golf event (third-party branding visible, so not to be captioned as a client), chair massage under the "Wellbeing at Work" neon, SPA marquee letters at a party. Sources in `assets/`, web sizes in `img/`. **Who is Kathleen in these photos (confirmed by Adam, 4 Oct 2026):** the therapist giving the massage in `chair-massage`, the person on the left in `spa-pair`, and the person on the right in `event-truck`. Note: in `spa-pair` the lettering on the left-hand apron reads "HOLITIC THERAPY TEAM"; the supplied files appear to have been through an AI image tool, so check the originals before launch.

**Current enquiry form fields:** full name, pamper party location, date, number of people, duration (2, 3, 4 or 5 hours), email, contact number.

**Known defects:** three "Add Your Heading Text Here" Elementor placeholder headings on the homepage; typos in live copy ("Hamman", "rime", "area's"); a mailto link pointing at an IP address; WhatsApp promoted but number never shown; pricing told three different ways across three pages; homepage leads with corporate, then parties, then corporate again; stock photography despite real team photos existing.

## 4. Treatments

From the client's brief: aromatherapy / full body massage · back massage · seated chair massage (workplace) · hot stone massage · Indian head massage · facials · reflexology · pregnancy massage · Hammam experience.

**Foot Ritual (added 19 Oct 2026, Kathleen's wording via Adam):** a foot soak, a gentle exfoliating scrub and a foot massage with warm, nourishing oil. Her text: "Take a moment to slow down and give your feet the care they deserve. Enjoy a soothing foot soak, a gentle exfoliating scrub, and a relaxing foot massage using warm, nourishing oil. A simple yet beautiful ritual to ease tension, restore comfort, and leave your feet feeling refreshed and cared for. After all, your feet look after you every day, now it's time to look after them." On the site as a condensed row under Reflexology on the treatments page. Slot length and setting not given: shown as "Ask us" and Parties until she confirms.

Also on the current site, **TBC** whether to keep:
- Deep tissue massage (with warming oils)
- Back to Life Hammam therapy (shower paste, body scrub, mud mask, hot steam, hot oil back/neck/shoulder massage). Minimum 60 minutes.
- Organic facial, deluxe organic facial (serum mask, balm facial massage, head/neck/shoulder massage), organic Cosmos facial for men
- Express manicure, express pedicure, foot therapy (peppermint, ginger and lavender foot massage, hard skin removal, cuticle care)
- Free essential oil upgrade on back massage; optional aromatherapy oils on pregnancy massage

Current site descriptions worth reusing:
- Indian head massage: suits thinning hair, migraines and stress
- Pregnancy massage: "fully qualified and experienced pregnancy massage therapists work together with mum to ensure she is happy at all times"
- Facials: every treatment begins with a consultation; suits all skin types

## 5. Pricing and booking terms

### Agreed new pamper party pricing (from Kathleen, received 6 Oct 2026)

| Duration | Price per person |
|---|---|
| 20 minutes | £25 |
| 30 minutes | £37 |
| 45 minutes | £52 |
| 60 minutes | £70 |

Minimum booking: 2 hours of treatment time per therapist.

- The new prices take effect when the rebuilt website goes live. Kathleen asked for them to be added at the final pre-launch stage and "held ready" until then.
- Bookings already confirmed at previously agreed prices stay at the price originally quoted.
- Still to come before launch: the cancellation policy and booking terms; deposit, payment and balance arrangements; any other pricing or booking information agreed at the final review.
- The table below is the old pricing from the current site, kept for reference. The live site still charges these until launch.

### Children's pamper party pricing (from Kathleen, revised 9 Nov 2026)

| Option | Time | Price per child |
|---|---|---|
| One mini treatment | 15 minutes | £13.50 |
| Two mini treatments | around 30 minutes | £22 |
| Mini nail treatment and simple hairstyling or braiding | around 35 minutes | £23.50 to £25, depending on hair length and styling requirements |
| Glitter tattoos (optional extra) | | around £3 to £4, depending on design |
| Party bags (optional extra) | | to be confirmed |

Minimum booking: two hours per party (per booking, not per therapist). Ages around 5 to 13. Usually up to 10 children, no fixed maximum. Her first message (8 Nov 2026) gave £13.50 per child as the starting price; she called the revised prices "a starting point for now", to review as the offering develops. Hairstyling, braiding and party bags must be requested in advance.

### Old pamper party pricing (per person, per treatment)

| Duration | Price | Current site's description |
|---|---|---|
| 20 minutes | £24 | Shorter treatments, or an add-on to build a longer tailored slot |
| 30 minutes | £35 | Most popular. Back massage, Indian head massage or a facial |
| 60 minutes | £65 | Full body massage, Hammam experience, or a combination such as massage plus facial |

Minimum booking time: **2 hours**. Perfect for birthdays, hen parties, baby showers and special occasions.

**Disclaimer (client's own wording):** Pamper party prices do not apply to corporate massage, wellbeing days or ongoing projects. All corporate enquiries are quoted individually.

**Booking terms (current site):** deposit required on booking; full payment due 7 days before the party. Gift vouchers available by enquiry. Packages page also says "Prices start from £60".

### Named packages on the current site (TBC: keep, simplify or drop)

| Package | Group | Time | Includes | Price |
|---|---|---|---|---|
| Amethyst | 1 to 4 people | 2 hrs | Back massage 30, facial massage 30, mani or pedi 30, Indian head 30 | £150 |
| Sapphire ("most popular") | 3 to 6 people | 3 hrs | Full body 60, luxury facial 60, reflexology 30, mani or pedi 30 | £180 |
| Diamond | 4 to 8 people | 4 hrs | Aromatherapy 30, hot stones 60, Back to Life 60, facial 30, reflexology 30, mani and pedi 30 | £240 |

Occasion packages are all "pick & mix" from the treatment list: Hen Party Pick & Mix · Girls Night In · I Love You Mum · Mum to Be (baby shower, pregnancy massage) · Time Out for 2 (two therapists treat two people at once).

## 6. Messaging

### Corporate benefits (from client's design)

Boosts wellbeing and morale · supports a healthier, more productive team · reduces stress and absenteeism · ideal for offices, events and ongoing projects.

Current site adds: rewards and recognises the team; helps staff cope with deadlines; therapists understand staff need to get back to work and leave people "lively and refreshed".

### Hakim Group events by year (Kathleen, 6 Oct 2026)

Keep these separate on the site; they are different events and show repeat bookings.
- **December 2024**: Hakim Group Annual Conference, Telford International Centre. The March 2025 date on the old post is its publishing date.
- **2025**: Hakim SPA, East Midlands Conference Centre. The six-therapist photo at the colourful Hakim backdrop (`team-six`) is from this event.
- **September 2026**: Hakim SPA, East Midlands Conference Centre. The "I'm a Clinician" photos, the four-therapists-with-delegates photo and the fun group photo with hats and accessories (`hakim-2026-hats`, received 6 Oct 2026 as a photo-booth print with a Hakim Group border; cropped to the photo so the logo border is not shown) are all from this event.
- **November 2026**: Hakim event to come; photos and details to follow.

### Large-scale corporate events (Kathleen, 6 Oct 2026)

KMP coordinates large corporate events with teams of 20+ practitioners, sometimes across more than one day, including other service providers when an event calls for them. Background she supplied, **not for the public site**: the 2024 Hakim Group annual conference had 16 massage practitioners on each of two days plus four make-up artists; the 2026 Hakim agreement added floating therapists, make-up and henna, with treatment timings, health-screen checks, booking arrangements and event coordination.

Her clarifications: "A-Team" is not a name for the Holistic Therapy Team and is not to be used as one. Make-up and henna artistry are specific to the Hakim event and are not standard KMP treatments. "Floating therapists" means massage therapists moving around an event giving short treatments, not a separate treatment. "Health screening" means the checks made before hands-on treatment to confirm someone is suitable and safe to treat and to spot contraindications or adaptations.

### Trust strip (client's own)

Professional & experienced team · established over 22 years · fully insured · on-site service · tailored to your needs.

### Taglines in use

"Sit back, relax, and let us take care of you" (also the current site's hero line) · "A happier, healthier you" · "Wellbeing at Work" · "Take time for you" · "Relax · Recharge · Feel Amazing" · "For people · for teams · for every occasion".

Current site's own headline: "Professional Massage Wellbeing & Pamper Services Across the East Midlands".

## 7. Social proof

Everything we can use to show that real organisations and real people book KM. Names only until the client confirms permission (see REQUIREMENTS.md open questions).

### Corporate client list

Supplied by the client on 25 Sep 2026, in her own words: "List of current and recent company's I work with for corporate, businesses universities & colleges where I provide my wellbeing massage services."

| Businesses | Universities and colleges |
|---|---|
| Mosca | Loughborough University |
| Miniclip | Leicester University |
| Homes By Honey | Loughborough College |
| Hakim Group | |
| PR Eden | |
| SDL Surveying | |
| Rank Interactive Ltd | |

Also evidenced on the current site's blog and testimonials, not on the client's list:
- RAF Lincolnshire (training day wellbeing session)
- Microlise (Eastwood, Nottingham, corporate wellbeing day)

Suggested use: a "Trusted by" strip on the home and workplace pages, with the three education names grouped so university and college buyers see their peers. Hakim Group doubles as a case study (2,000+ attendee conference) and a written testimonial, so it can lead.

**TBC:** written permission to name each publicly; whether logos may be used; whether any client would give a short quote or act as a reference.

### Google reviews
 (verbatim, all 5 stars, 7 in total)

- **Andrea Wilson**: "We use Kathleen for seated corporate massages at work and she is WONDERFUL! An exceptional masseuse as well as a genuinely lovely person. Would absolutely recommend her to anyone :)"
- **Sam Ryman**: "We use KM for corporate massages at work, Kathleen has helped so many of us with aches and pains! The best service you'll find anywhere! And such lovely people!"
- **Steff Ryman**: "Thank you so much Kathleen, your kind, caring nature made me feel so at ease. Your massages are amazing and have really helped my back. Highly recommend to anyone"
- **Amy Duffield**: "I can highly recommend Kathleen. She really cares about giving an amazing experience and is such a lovely lady too."
- **Denise Barker**: "I have the pleasure of having Kathleen come to my workplace once a month to provide massages for myself and my colleagues, courtesy of the company. I can confidently say that she gives an exceptional massage, one of the best I've ever experienced! Kathleen's skills and professionalism truly stand out, making each session a wonderful break from our busy workdays."
- **Gaye Tytherley**: "Kathleen is exceptional. Such a talented massage therapist and a genuinely wonderful lady. We use her for our corporate massages and I also personally had a pamper party. The massages are heavenly! She is totally reliable, very well priced and gives a high quality service. 100% recommend"
- **Jodie Piggin**: "Myself and my Partner booked for a 30 minute each deep tissue massage with Kathleen. Kathleen came to our cabin based at Sherwood Pines, which was booked by Forest Holiday. Kathleen was very polite, well organised and would definitely recommend. We will certainly book again."

### Client feedback sent to Kathleen directly

- **Lesley Gilchrist**, Duty Manager, Elite Athlete Centre and Hotel, Loughborough University (received via Adam, 5 Oct 2026; a message to Kathleen, not a Google review): "Just wanted to say a big thank you for the amazing massages we had last week, the team all really enjoyed them. The scented oils all smelt lovely and the way it left the skin after was so soft. We all really liked the hot stones which got into the bones and left us all feeling really relaxed. The room we had was set up with soft lighting and relaxing music which helped relax us during a busy working week. Thank you again and hopefully we see you soon."
  - Used on the KMP Collection workplace page, without the closing line. Address on her sign-off: Leicestershire LE11 3TD (not published).
  - **TBC:** that Lesley and the Elite Athlete Centre are happy to be named and quoted on the website.

### Other testimonials on the current Testimonials page (not Google, source TBC)

- **Hakim Group** (annual retreat 2024): "A professional, well organised service and run smoothly with great outcome from the weekend conference retreat"
- **Charlotte** (workplace wellbeing day): "She made me feel really comfortable and the massage was brilliant. I felt much more relaxed"
- **Jodie Piggin** (hen party): "Kathleen & her team of therapists were professional, friendly, knowledgeable and lots of experience"
- **Bianca Louise**, **Ramartha**, **Gertrude Sandy**, **Grethel Gayle** (Shiningford Manor), Natalie's pamper party guests, and a couples booking at Sherwood Forest Holidays. Short, positive, mostly about pain relief and the therapists being warm.

### Case studies (current blog, reusable as corporate proof)

- RAF Lincolnshire: onsite chair massages at a training day wellbeing session (post dated 26 Mar 2025)
- Hakim Group annual conference, Dec 2024, Telford International Centre, 2,000+ optical professionals (20 Mar 2025)
- Microlise, Eastwood, Nottingham: corporate wellbeing day with chair massage (27 Feb 2025)

## 8. Partners and referral channels

### Group Escape Houses

A UK-wide discovery and booking platform for large group holiday homes and add-on experiences (hen parties, birthdays, corporate retreats). They list a pamper party package at https://www.groupescapehouses.co.uk/experiences/pamper-party-package and Kathleen says they are advertising her package through it.

On 25 Sep 2026 they asked Kathleen to add this line to the KM site, with "Group Escape Houses" linked to the listing above:

> Book a pamper party for a group weekend through Group Escape Houses.

Kathleen is happy for us to change the placement or wording for SEO.

**What the listing actually says (checked 25 Sep 2026):**
- Does not mention KM Pamper Parties by name and does not link to kmpamperparties.co.uk.
- Describes a generic package: mini facial, hand massage, manicure or polish, light makeup touch-up. 3 to 4 hours, up to 16 guests, several therapists at once.
- Priced £70 to £78 per guest including VAT, by group size. KM's own per-person pricing is £24 to £65 per treatment.
- Coverage listed as Brighton, Bath, London, Cotswolds, Lake District and others. East Midlands not called out.
- Stock spa photography, no reviews.

So as it stands the link is one-way: it sends KM's visitors and link equity to the platform, and the platform gives KM no visible credit. It is still a genuine referral channel for group weekend bookings, and Kathleen wants the relationship, so the link goes in. The ask back is a named listing and a backlink (see REQUIREMENTS.md open question 14).

### Accommodation providers (Kathleen, 4 Oct 2026)

Kathleen checked which accommodation providers actually link to her site. Include these for now:

| Provider | What to show | Notes |
|---|---|---|
| Group Escape Houses | Link to https://www.groupescapehouses.co.uk/experiences/pamper-party-package | Wording: "Book a pamper party for a group weekend through Group Escape Houses." |
| Ashbourne Self Catering | Link to https://www.ashbourneselfcatering.com/ | |
| Darley House, Matlock | Contact: Lucy Arterton, 07719 894 663 | They give guests Kathleen's details rather than linking, so Lucy's contact details are enough for now. Lucy's number goes on a public page: worth confirming she is happy with that |
| Airbnb | Profile link to follow | Profile being set up; Kathleen will send the direct link when live |

Leave off for now: The Malthouse, The Temple and The Mill Managers (they give guests Kathleen's email rather than linking) and The Old Barn Apartments, Edwinstowe (no link to her site found).

### Forest Holidays / Sherwood Pines

Not a confirmed partner, but a Google review says a couples booking at a Sherwood Pines cabin "was booked by Forest Holiday". Worth asking whether there is an arrangement worth naming, since it is the same holiday-let channel as Group Escape Houses but local.

## 9. Brand direction from the client (4 Oct 2026)

Kathleen sent a visual brand sheet (`assets/kmp-brand-sheet.png`) and a covering note. It is the direction she is happy to start from; individual areas get refined as the site takes shape. It is a starting point, not something to copy exactly.

**Naming.** The main business remains KM Pamper Parties / Holistic Therapy Team – Wellbeing Services. KMP is the shortened branding for the new collection, merchandise and event presentation.

**Palette (from the sheet).** Charcoal Black #1A1A1A · Warm Gold #C9A96A · Blush Pink #D9B4B0 · Cream #F7EFE9 · White #FFFFFF.

**Type (from the sheet).** Headings in Playfair Display ("elegant serif"). Sub headings and body in Montserrat ("clean and modern", "readable and professional").

**Logo.** A blush lotus above a serif KMP: gold K, black M on light or white M on dark, blush P. Beneath it "PAMPER PARTIES", then "HOLISTIC THERAPY TEAM" in gold and "WELLBEING SERVICES", closed by a small gold heart between two hairlines. We do not have the artwork files yet.

**Feel.** Professional, warm, luxurious and welcoming, rather than overly corporate or clinical. Cohesive, with softer details and a premium wellbeing feel throughout, while still clean and easy to navigate. Brand words on the sheet: professional, approachable, trusted, luxurious, wellbeing.

**Two sides, clearly represented.**
- Corporate wellbeing has its own professional identity: the Holistic Therapy Team, workplace wellbeing, on-site chair massage, wellbeing days, team building, stress relief, and supporting healthier, happier teams.
- Pamper parties keep the softer, relaxing, boutique and welcoming feel, with a sense of quality and attention to detail.

**Straplines on the sheet.** Workplace banner: "Restore · Recharge · Reconnect" and "Invest in your team's wellbeing". Corporate backdrop: "Restoring People · Empowering Teams · Brighter Workplaces". Party banner: "Relax · Rejuvenate · Pamper Parties · Wellbeing Events · Private Groups". Closing panel: "Pamper · Relax · Rejuvenate · Wellbeing · Together".

**The KMP collection.** Black embroidered aprons, gold "Spa Holistic Therapy Team" dispatching badges that attach to the apron, embroidered towels in black and pink, a couch set-up with a branded fitted sheet and top sheet, a one metre by one metre sheet for on-site chair massage, and massage chair covers.

**Event presentation.** Separate pamper party and corporate wellbeing pull-up banners and backdrops, with soft ambient lighting, galaxy lighting and aromatherapy diffusers where appropriate.

**Imagery.** Everything on the sheet is AI-generated concept imagery, including the team photograph, which is not the real team. None of it goes on the site. The finished website uses Kathleen's original photographs from events, pamper parties, corporate bookings and the therapy team; she will send them when asked.

## 9b. Our Story (Kathleen, 6 Oct 2026)

Supplied in full and used verbatim on the About page of the KMP Collection prototype (the one em dash in her text became a comma). Facts in it that are new to this file: she began by volunteering with a multicultural women's group; early work through Sure Start and mother-and-baby programmes; corporate treatments at Capital One and a BBC Children in Need event; work with the Carers Federation and Haemophilia Society events; Team Leader, management and Projects Manager roles; a Manchester wellbeing booking that grew from three days into about four years of weekly work.

## 9c. Booking, Cancellation & Complaints Policy (Kathleen, 8 Oct 2026)

Supplied in full for private bookings and pamper parties and published verbatim on the prototype's terms page. Key terms: 25% deposit to secure; balance due 7 days before; cancellation charges of deposit only (14+ days), 50% (7 to 14 days), 100% (within 7 days); reductions may count as partial cancellation; set-up time is outside the booked treatment period; late or missed treatments may be shortened or lost without refund; therapists may adapt, postpone or decline for suitability; travel charges agreed at quotation; complaints in writing within 14 days. Workplace and corporate bookings are not covered by it.

## 10. Blog

### Posts in the new site (KMP Collection prototype)

Live URLs since 18 Dec 2026: `/blog/hakim-group-telford-2026/`, `/blog/hakim-group-conference-2026/`, `/blog/hen-party-red-roofs-barn/`, `/blog/raf-lincolnshire-training-day/`, `/blog/hakim-group-conference-2024/`, `/blog/microlise-eastwood/`. The old current-site URLs below redirect to them.

| Post | Published | Side | Prototype route | Current-site URL to redirect |
|---|---|---|---|---|
| Bollywood Glamour at the HAKIM Group Annual Conference, Telford 2026 | New, Kathleen's PDF of 10 Dec 2026; event 28 and 29 Nov 2026 | Workplace | `#blog-hakim-telford-2026` | None, new post |
| Hakim Group Conference: Corporate Wellbeing at the East Midlands Conference Centre | New, sent by Kathleen via Adam 5 Oct 2026; event dated 27 Sep 2026 | Workplace | `#blog-hakim-group-conference-2026` | None, new post |
| A Relaxing Hen Party Pamper Experience at Red Roofs Barn | New, sent by Kathleen 4 Oct 2026 | Parties | `#blog-hen-party-red-roofs-barn` | None, new post |
| Enhancing Employee Well-being: Onsite Chair Massages at RAF Lincolnshire Training Day | 26 Mar 2025 | Workplace | `#blog-raf-lincolnshire-training-day` | /employee-well-being-onsite-chair-massages-raf-lincolnshire/ |
| Hakim Group's Annual Conference 2024: A Weekend of Well-being and Professional Growth | 20 Mar 2025 | Workplace | `#blog-hakim-group-conference-2024` | /hakim-groups-annual-conference-2024-a-weekend-of-well-being-and-professional-growth/ |
| KM Pamper Parties Enhances Employee Wellness at Microlise with Onsite Chair Massages in Eastwood, Nottingham | 27 Feb 2025 | Workplace | `#blog-microlise-eastwood` | /km-pamper-parties-microlise-chair-massages-eastwood-nottingham/ |

The three older posts were copied from the current site on 4 Oct 2026 and checked word for word against its WordPress API. Only the bold keyword styling and invisible characters were dropped. The closing "visit our homepage" link in the Microlise post points at the new home page.

**The hen party post.** Kathleen's suggested title was "A Relaxing Hen Party Pamper Experience at Red Roofs Farm"; her text says "Red Roofs Barn" and a notice in one of her photos is headed "Redroofs Barn", so the prototype uses Barn (open question 21). A group of six; the photos show the welcome sign (bride's first name visible), the treatment couch in the living room, the products table, and four of the guests outside.

### Photos added for the blog

Sources in `assets/`, web sizes in `img/` with `-sm` variants.

- Hen party, from Kathleen: `hen-redroofs-group` (cropped to the four guests under the pergola; the lead image), `hen-redroofs-welcome`, `hen-redroofs-room`, `hen-redroofs-couch`, `hen-redroofs-products`. Her sixth photo, a closer view of the couch, is kept in `assets/hen-redroofs-close.jpg` but not shown. `hen-redroofs-welcome` is also the hero photo on the KMP Collection parties page; it shows the bride's first name.
- RAF, from the current post: `raf-lincs-jet`, `raf-lincs-cockpit` (both are Kathleen in front of wall-sized aircraft photographs; neither shows a massage).
- Hakim Group Telford Nov 2026, extracted from Kathleen's PDF (`hakim-telford-2026-post.pdf`): `hakim-telford-2026-team` and `-team-end` (two frames of the 39-strong team seated in the foyer), `hakim-telford-2026-henna-1` to `-4` (hands only), `hakim-telford-2026-makeup-1` to `-6` (guests' faces, small files, permissions to confirm). Originals not yet supplied.
- Hakim Group, from the current post: `hakim-conf-team`, `hakim-conf-group` (two near-identical team shots on the steps at Telford International Centre), `hakim-conf-spa` (the light-up SPA letters in a conference corridor).
- About page: `kathleen-portrait`, from a photo Adam supplied on 4 Oct 2026 of Kathleen standing in front of a blue and pink wall mural at a client's premises. Processing: cropped to a 4:5 portrait; the mural's white lettering (the host company's mission statement) and ring removed from the background; her visitor pass blurred so no name, photo or barcode can be read; upscaled with Real-ESRGAN blended half and half with the original, plus a light exposure and contrast lift. The working file is `assets/kathleen-portrait-source.jpg`. The uncropped original is deliberately not in the repository because it shows the client's wall statement and the pass. The current site's media library holds no better portrait: besides two phone selfies it is stock photography, bulk-article illustrations and three other companies' logos.
- Microlise, from the current post: `microlise-massage`, `microlise-chair`, `microlise-back`. Not used: Kathleen in front of the Microlise logo wall, a selfie in front of a Microlise banner, the Queen's Award plaque, and the three-photo collage used as the post's featured image (open question 24).

Worth knowing: `hakim-conf-spa` shows that the light-up SPA letters photo used across the concepts as the "pamper party" image (`spa-letters`) was taken at the Hakim Group conference, not at a pamper party. The hen party photos are now the only real party photographs we hold.

**The Hakim Group 2026 post.** Text used as supplied, including Kathleen's "KMP Pamper Parties" wording. Her three chosen photos are original, not AI-generated: `hakim-2026-team` (seven therapists around a blue sofa, the lead image), `hakim-2026-massage` (four therapists with four seated delegates) and `hakim-2026-display` (three therapists at the "I'm a Clinician" display). Organiser feedback has been requested and is to be added to the post when it arrives. Delegates are identifiable in the massage photo.

**Full-team photo replaced (5 Oct 2026).** `team-all` in `img/` is now an edited version Adam supplied of the same group photo on the conference steps (source: `assets/team-all-edit.jpg`); the earlier version is still in `assets/` under its original file name. It is used by all five concepts. The edit appears to have been made with an AI image tool: some apron lettering is garbled and faces may differ slightly from the original, which matters because Kathleen asked for genuine photographs rather than AI-generated people.

### Hidden articles on the current site

The current site's sitemap lists 44 more articles that are live but do not appear on its blog page or in its public post feed. They are generic how-to guides published in bulk in March 2025 ("How to Host the Ultimate DIY Spa Party at Home", "Best Spa Party Ideas for Bachelorette Event", "How to Organize Spa Happy Hour at Work" and similar), around 2,000 words each, with illustrative images rather than Kathleen's own photographs. They were not migrated. For launch they need a decision: redirect each to the new blog, rewrite the useful ones, or let them go (open question 20). The full list is at https://kmpamperparties.co.uk/post-sitemap.xml.
