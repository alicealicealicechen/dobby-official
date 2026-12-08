# Dobby AI Website — Editor's Guide

For the marketing team. No technical knowledge needed, and every change is
reversible — the editor keeps a full history.

**In a hurry?** The [quick reference](#quick-reference) at the bottom lists the
common jobs and where each one lives.

---

## Before you start

There are two separate copies of the site. Practise on the test site, do the
real work on the live one.

|  | Test site | Live site |
|---|---|---|
| **Website** | [dobby-official.vercel.app](https://dobby-official.vercel.app) | [dobbyai.co](https://dobbyai.co) |
| **Editor** | [dobby-official.vercel.app/studio](https://dobby-official.vercel.app/studio) | [dobbyai.co/studio](https://dobbyai.co/studio) |
| **Who can see it** | you and the team | everyone |
| **Content** | its own, whatever has been tried out there | the real thing |

The two hold **completely separate content**. Nothing you write, change or
delete on one can reach the other, so the test site is somewhere to get a feel
for the editor with no chance of publishing something by accident.

That same separation is the catch: work done on the test site stays there.
Anything you want on the real website has to be written again on the live one.
Use the test site to learn the tool, not to draft the words.

Sign in to either editor with the account you were invited on. If it says you
don't have access, ask the site administrator to add you to the project. The
test site asks for a Vercel login as well the first time — same person to ask.

The editor is called **Sanity Studio**. Content types are listed down the left,
the document you're editing sits in the middle. What you change here reaches the
website once you publish it.

---

## The three rules that matter

### 1. Chinese and English are separate documents

The site is bilingual. **Every kind of content exists twice** in the editor, each tagged with its language:

```
Home page
 ├── Home page (zh)   ← editing this changes only the Chinese site
 └── Home page (en)   ← the English site is a different document
```

**Editing one does not touch the other.** This is the thing people forget most often.

Every document has a **Language** field at the top, set to either `zh` or `en`. It decides which site the document appears on. **Never change it on a document that already exists** — see [Please don't](#please-dont) for why.

### 2. Nothing is live until you press Publish

While you edit, a **Publish** button sits in the bottom right.

- Haven't pressed it → your changes are a draft, **the website is unchanged**
- Pressed it → live

Drafts are safe. Edit slowly, leave halfway through, come back tomorrow — the public site stays exactly as it was.

### 3. Give it up to a minute

Publishing does not update the website instantly. Allow up to a minute; it is
often quicker.

Not seeing the change straight away is normal — **wait a moment and refresh**.
If it is still missing after three minutes, open the page in a private window:
you are probably looking at your own browser's cache rather than the site.

---

## Seeing your changes before they go live

A draft on its own changes nothing you can look at — the public site only ever
serves published content. To see a draft **rendered as a page**, use
**Presentation**.

**1.** In the Studio, click the **Presentation** tab at the top left, beside
Structure.

**2.** The screen splits: the website on the right, the document editor on the
left.

**3.** Make your changes, then press the **reload button** in the preview
toolbar to see them. Saving the draft is enough — **no need to publish**.

**4.** The preview is clickable. Navigate to any page inside it and the editor
on the left switches to the document behind that page.

**5.** Publish only once it looks right.

The preview does not refresh by itself as you type; reload it when you want to
check your work. Everything else about it is live — the page you are looking at
is the real site, rendered with your unpublished draft.

While previewing, an orange bar reads *Previewing unpublished changes* with an
**Exit preview** link. That bar exists only inside the preview — visitors never
see it.

**Opening the site in a normal tab never shows drafts.** `dobbyai.co` always
serves the published version. That is deliberate: a preview that leaked to the
public would be indistinguishable from publishing by accident.

**Presentation has a Published / Drafts switch** at the top. Flip to Published
to compare your draft against what is currently live.

### A draft needs a Slug before it can be previewed

Presentation finds a document **by its URL**. A post with no **Slug** has no
URL, so there is nowhere to preview it — the editor pane stays empty and it
looks as though preview is broken when the document simply is not on the site
yet.

A brand-new post needs three fields before it can be looked at:

| Field | Why |
|---|---|
| **Language** | decides which of the two sites it belongs to |
| **Title** | the page needs a headline |
| **Slug** | this *is* the URL — press **Generate** |

Everything else can stay empty; the page renders regardless. And you still do
not need to publish.

A half-finished draft is also kept out of the article list until it has a slug,
so the preview never shows you a card that leads nowhere.

### Not every page has an editor beside it

| Page | In Presentation |
|---|---|
| Home page, Product page | preview **and** editor |
| A single article | preview **and** editor |
| A category page | preview **and** editor |
| A single job opening | preview **and** editor |
| **The Product Guide index**, **Careers**, Contact | **preview only** |

The Product Guide index is a list of articles rather than a document someone wrote, so
there is nothing to open beside it. That is expected, not a fault — edit the
individual articles instead.

### Language has to match

An article tagged `en` only ever appears on the English site, and it can only
be filed under a category that is also `en`. Mixing them is the usual reason a
new article is nowhere to be found: it was written in one language and looked
for in the other.

---

## What you can edit

| In the editor | On the website |
|---|---|
| **Home page** | dobbyai.co landing page |
| **Product page** | the Product / Services page |
| **Post** | each Product Guide article |
| **Category** | the Product Guide's category labels |
| **Job opening** | each job on the Careers page |
| **Site settings** | footer details, default share image, redirects |

Navigation labels, page layout and button placement are **not** in the editor — those need an engineer. The editor owns the words and the pictures.

---

## Getting started: your first Product Guide article

Follow this order the first time through — **step 1 comes first for a reason**.

### Step 1 — Create a category first

The editor will let you save a post without a category, but the article page
always shows one — so an article with none displays whichever category happens
to be first, which is rarely what you meant. Make the category first and pick
it deliberately.

Click **Category** on the left, then **+** to create one:

| Field | What to put |
|---|---|
| **Language** | `zh` or `en` |
| **Category name** | e.g. "Product news" |
| **Slug** | press **Generate**, or type lowercase English yourself (e.g. `product-news`) |
| **Category description** | a sentence or two, shown at the top of the category page |
| **Accent colour** | leave empty to use the default brand colour |
| **Order** | a number. Lower sorts first: 1, 2, 3 |

Press **Publish**.

Then **create it a second time** for the other language: same steps, with the other **Language** value and a translated **Category name**.

> **Use the same Slug in both languages** (`product-news` in each). The
> language switcher swaps only the `/zh/` or `/en/` part of the address and
> keeps the rest, so a different slug points at a page that does not exist and
> the reader gets a 404.

### Step 2 — Write the post

Click **Post** on the left, then **+**:

| Field | Notes |
|---|---|
| **Language** | `zh` or `en` |
| **Title** | the headline |
| **Slug** | press **Generate**. A Chinese title can produce an unreadable slug — type lowercase English with hyphens instead, e.g. `why-on-premise-ai` |
| **Excerpt** | two or three sentences. Used on the article card and as the Google search description |
| **Categories** | **Add item**, then pick the category you just made. More than one is fine |
| **Published at** | the article list sorts by this, **newest first** |
| **Read time** | typed in by hand, e.g. "5 min read" |
| **Main image** | the banner at the top of the article (sizes below) |
| **Body** | the article itself |
| **SEO** | safe to leave empty, see below |

Press **Publish**.

### Step 3 — Keep the slugs matching

The Chinese and English versions of the same article need **the same value in Slug**:

```
Chinese   Language zh   Slug  why-on-premise-ai
English   Language en   Slug  why-on-premise-ai   ← identical
```

The language switcher swaps only the `/zh/` or `/en/` part of the address and
keeps everything after it. Matching slugs are what make it land on the
translation; different ones send the reader to a page that does not exist.

Writing only one language is fine — the article simply will not exist on the
other site. Be aware that the switcher will still offer it, and lead to a 404.

---

## Using the body editor

| Format | Use it for |
|---|---|
| **Normal text** | ordinary paragraphs |
| **Subheading H2** | section headings |
| **Subheading H3** | sub-sections |
| **Quote** | pull quotes |
| Bulleted / Numbered | lists |
| **Bold**, *Italic*, `Code` | select the text, then use the toolbar |
| Link | select text → link icon → paste the URL |
| Image | click **+** to insert; a caption is optional |

### H2 headings become the table of contents

The contents list beside an article is **generated from your H2 headings**. You never maintain it by hand.

Which means: to put a section in the contents, make it an H2. To keep it out, use H3 or bold instead.

---

## Adding a job opening

Click **Job opening** on the left, then **+**:

| Field | Notes |
|---|---|
| **Language** | `zh` or `en`. Create one for each language, with the **same Slug** |
| **Job title** | the headline |
| **Slug** | the address: `dobbyai.co/en/careers/your-slug`. Lowercase English with hyphens |
| **Details line** | one short line under the title, e.g. "Taipei · Full-time" |
| **Image** | shown beside the job and as a banner on its page. Empty shows the Dobby logo in the list |
| **Body** | the full job description. H2 headings become the contents list |
| **Apply link** | a web address, or `mailto:` followed by an email address. Leave empty for no Apply button |
| **Order** | a number. Lower comes first |

Press **Publish**, and the job appears on the Careers page. To close a job, **Unpublish** it in both languages. With no jobs published, the page says there are no open positions.

The heading and intro at the top of the Careers page need an engineer to change.

---

## Editing the home page

Fields are ordered the way the page is, top to bottom.

**Hero — the large block at the top**

| Field | Where it lands |
|---|---|
| Hero · Eyebrow | the small line above the headline |
| Hero · Heading line 1 | first line of the big headline |
| Hero · Heading line 2 | second line |
| Hero · Highlight | follows line 2, **shown in the brand orange** |
| Hero · Intro | the paragraph under the headline |
| Hero · Button label | the button under the intro; always goes to the Product page |

**Dark band — the dark section under the hero**

Everything below lives in one dark section, in this order: the Dark band heading and body, the extra dark bands, the Platform row of three, and finally the image at the bottom.

Heading, Body and Image. Leaving the image empty falls back to the built-in one.

**More dark bands**

A list of extra heading-and-body blocks shown under the Dark band text, each with its own Heading and Body. **Add item** to add one; drag to reorder. Leave it empty and the built-in copy shows.

**Platform**

**Platform · Heading** and **Platform · Intro**, then **Platform · Columns**: up to three items, each with a Heading and Body, shown side by side as a row of three (stacked on phones). Any field left empty falls back to the built-in copy.

**Selling points**

A **Selling points · Heading**, then a list of points, each with its own Heading and Body. **Add item** to add one; drag to reorder.

**CTA — the closing call to action**

Eyebrow, Heading, Body and Primary button. **CTA · Secondary links** has a **Goes to** dropdown limited to Product, Product Guide and Contact — that restriction exists so a link can't point at a page that doesn't exist.

---

## Editing the product page

Also in page order:

- **Hero** — Heading and Intro
- **Overview** — a product screenshot
- **Features** — each has an **Icon**, **Heading** and **Body**. Icon is a dropdown (Upload / Lock / Edit / Dual chat / Document); you can only pick from it
- **How it works** — a Heading, then a list of steps, each with a Heading and Body. Numbers (01, 02…) are added automatically, so don't type them
- **Plans** — each has a Plan name, Subtitle, One-line summary, an **Included** list, and a **Button label**. The button goes to the Contact page; leave the label empty for no button
- **FAQ** — question-and-answer pairs, add or remove freely. Leave a blank line in an answer to start a new paragraph
- **Closing** — Heading and Button label

---

## Image sizes

Check the size before uploading, or the image will look blurry or get cropped.

| Where it's used | Upload at | Cropped? |
|---|---|---|
| **Main image** — on a Post | 2400 × 560 | **Cropped to a banner** — keep the subject centred |
| **Image** — on a Job opening | 2400 × 1680 | **Cropped**, and to a wide banner on the job page — keep the subject centred |
| **Images inside an article** | 1360 wide or more | No, aspect ratio preserved |
| **Dark band · Image** — Home page | 2288 wide or more | No |
| **Overview · Screenshot** — Product page | 2728 × 1532 (16:9) | No |
| **Social share image** — SEO section | 1200 × 630 | No |

These are twice the display width so the image stays sharp on high-resolution screens.

**Always fill in Alt text.** Every image field has one. Describe what the image shows — screen readers rely on it, and Google reads it too.

---

## The SEO section

Every content type has an **SEO** block at the bottom. **All of it can be left empty** — the page title and excerpt are used automatically, and that is usually the right answer.

When you do want to override:

| Field | Notes |
|---|---|
| **Meta title** | the headline in Google results. 60 characters or fewer |
| **Meta description** | the description underneath. 160 characters or fewer |
| **Canonical URL** | **leave empty** unless this article is also published on another site |
| **Social share image** | what LinkedIn and Facebook show, 1200 × 630 |
| **Hide from search engines** | keeps the page out of Google. **Normally leave this off** |

---

## Where enquiries go

Contact form submissions are **emailed to sales@dobbyai.co only**. They are not stored in the editor and you won't find them there.

That's deliberate: the content database becomes publicly readable once the current plan expires, and customer names, addresses and enquiries have no business sitting somewhere public.

**So manage enquiries from the inbox.** It is the only list — replying, tagging and assigning all happen there.

If a customer says the form won't submit, tell the site administrator: that means the mail service is failing. The form shows an error with the email address when that happens, so the customer can write in instead.

---

## Site settings

Footer details and site-wide defaults. **One document per language**, like everything else.

Site name, Tagline, Site description, Contact email, Address (one line per entry), LinkedIn, Default share image.

**Post byline** is the author name shared by every article — the Product Guide has no separate author records, so all posts carry the same name.

**Empty fields fall back to sensible defaults**, so you don't have to fill it all in at once. Set only what you want to change.

### Redirects

Also under Site settings. Use these when **a URL has changed but old links are still out there** — links people shared, old Google results, a short URL printed on a business card.

Click **Add item** and fill in two fields:

| Field | What to put |
|---|---|
| **Old URL** | the path being retired, e.g. `/pricing` |
| **New URL** | where it should go, e.g. `/product` |

**The language prefix is optional — both of these are valid:**

```
/pricing        → /product      applies to both sites, each staying in its own language
/zh/pricing     → /zh/product   Chinese site only
```

Capitalisation and trailing slashes are ignored, so `/Pricing/` and `/pricing` are the same entry.

New URL can also be a full external address (`https://…`) — a partner's page, for instance.

**Two things stop you breaking anything here.** A redirect is only consulted once no real page has matched, so even if you typed `/product` (a page that exists), the real page always wins. And like everything else it goes live within a minute of publishing, with no engineering involved.

---

## Working across two languages

Whoever writes the Chinese, two things need to stay in step.

**Slugs must match** between a document and its translation. Everything else can differ freely — headline, images, even length.

**Established translations should stay consistent.** Some product terms are already settled on this site; check an existing page before inventing a new rendering of one.

If only one language gets updated, the other simply keeps showing what it had. It does not go blank and nothing breaks — the two sites are independent.

---

## When something looks wrong

**I published but the site hasn't changed**
Check you actually pressed **Publish** (bottom right). If you did, wait a minute and try a private window.

**My post isn't in the list**
Three things to check: the Language field, whether it is published, and whether **Hide from search engines** got switched on in the SEO section — those posts are left out of listings.

**Switching language gives me a 404**
Either the other language does not exist yet, or the two documents have
different **Slug** values. Make the slugs identical.

**My category is not showing on the site**
An unpublished category can still be picked in a post, but it does not exist on
the website until you publish it. Open it and check for a draft marker.

**I deleted something by mistake**
Sanity keeps history. Open the document → the three dots in the top right → **Review changes** — you can see every edit and roll back. If that does not recover it, ask engineering.

---

## Please don't

**Vision** — the tab at the top left is a database query tool for engineers. Clicking it breaks nothing, but there is nothing there for you.

**The Language field on an existing document** — do not switch a `zh` document to `en`. That removes it from the Chinese site and creates a duplicate on the English one. To make a translation, **create a new document** instead.

---

## Quick reference

| I want to | Go to |
|---|---|
| Change the home page headline | Home page → Hero · Heading line 1 |
| Swap the home page image | Home page → Dark band · Image |
| Add a product feature | Product page → Features → Add item |
| Edit a plan | Product page → Plans |
| Add an FAQ | Product page → FAQ → Add item |
| Publish an article | Category (first) → Post |
| Change the footer address | Site settings → Address |
| Point an old URL at a new page | Site settings → Redirects |
| Read customer enquiries | the sales@dobbyai.co inbox, not the editor |

---

**Three things to remember: the two languages are edited separately, nothing
is live until you press Publish, and publishing takes up to a minute to
appear.** Everything else is safe to explore — drafts never touch the public
site, and every change can be rolled back.
