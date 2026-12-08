# Privacy Policy

for the browser extension **SkimCue – Video Player Controls**

**As at 8 December 2026**

---

## 1. Controller

Hamza Jenbaz, Münsterstraße 231, 44534 Lünen, Germany  
Email: hamza68j7@gmail.com  

No data protection officer has to be appointed (Art. 37 GDPR, Section 38 BDSG):
nobody is permanently occupied with the automated processing of personal data.

## 2. The principle, and why it can be checked

SkimCue has **no server of its own**, no user account, no analytics, no
tracking and no advertising. The extension requests exactly one permission,
`storage`, for your own preferences. It requests **no** host permissions and
runs only on `https://www.instagram.com/*`. All executable code ships inside
the package; nothing is loaded from the network.

The scripts that run on Instagram pages **cannot** reach the network: they
contain neither the payment library nor a single `fetch` call. The automated
test suite scans every one of those scripts for exactly that and fails on a
hit. Every network connection that exists at all is made from the popup, and
only when you trigger it.

## 3. Processing at a glance

| What | Where | Who receives it | Legal basis |
| --- | --- | --- | --- |
| Preferences (bar, shortcuts, volume, speed) | your browser only | nobody | Art. 6(1)(b) GDPR |
| Insights (usage figures, off by default) | your browser only | nobody | Art. 6(1)(a) GDPR |
| Email address for trial, purchase and licence check | ExtensionPay, Stripe | payment providers | Art. 6(1)(b) GDPR |
| Payment details (card etc.) | Stripe only | Stripe | Art. 6(1)(b) GDPR |
| Licence state in browser sync | Google, where applicable | Google | Art. 6(1)(b) GDPR |
| IP address when the price is fetched | ExtensionPay | ExtensionPay | Art. 6(1)(b), (f) GDPR |
| Support emails | your and our email provider | Google (Gmail) | Art. 6(1)(b), (f) GDPR |

## 4. Preferences

Your preferences live in `chrome.storage.local`, that is, in the storage of
your own browser profile. They never leave that profile, are not synchronised
and cannot be seen by the provider. Removing the extension deletes them.

The legal basis is Art. 6(1)(b) GDPR: without stored preferences the
contractually owed function does not exist. Storing this information on your
terminal equipment requires no consent under Section 25(2) no. 2 TDDDG,
because it is strictly necessary for the service you expressly requested.

## 5. Insights

Insights is **off by default**. While it is off the sampler does not run and
not a single key is written — not even a schema marker.

When you switch it on, **six integers per day** are stored: number of reels,
number of stories, time spent in milliseconds, watch time, content time and
number of video posts. Nothing else is stored: no URLs, no media IDs in clear
text, no captions, no usernames, no thumbnails, no media.

So that a reel is counted only once a day, the extension keeps a short digest
of the media ID, salted per installation. Those digests are discarded when the
day turns; the export contains neither the digests nor the salt.

All of it stays in your browser profile. There is no server for it, no
transmission and no network request. The provider has **no access** to these
figures and could not produce them even if asked.

The legal basis is your consent under Art. 6(1)(a) GDPR, given by turning the
switch on. You may withdraw it at any time by turning the switch off; the
lawfulness of processing before withdrawal is unaffected. "Delete all" in the
*Insights* tab erases the record irreversibly, "Export" hands it to you as a
JSON file. Since this browser holds the only copy, the export is also the only
backup there is.

## 6. Trial, purchase and licence check

**ExtensionPay** is used for the seven-day Pro trial and for the purchase,
with **Stripe** behind it as the payment provider.

- For the trial and for the purchase you enter an **email address** on a page
  operated by ExtensionPay. The trial requires **no payment details**.
- SkimCue passes on nothing beyond that email address: not what you watched,
  not for how long, not which Instagram account you use, and not a single
  Insights figure. The licensing code cannot technically read those keys.
- **Payment details reach neither SkimCue nor the provider.** Card and payment
  data are collected and processed solely by Stripe on its own pages.
- When those pages are opened and on every licence check, your **IP address**
  and browser details are unavoidably transmitted to ExtensionPay.

The legal basis is Art. 6(1)(b) GDPR: without this processing no trial can be
set up, no purchase settled and no licence restored.

> **[To be completed before publication]** The exact company name, address and
> privacy policy of ExtensionPay, and the Stripe entity responsible for you,
> must be taken from the provider account's contract documents and named here.
> See [`README.md`](README.md), item 1.

## 7. The only network request the extension itself makes

There is exactly one thing the extension fetches by itself: the list of
available prices, so the popup can state the current one.

- It happens **in the popup only**, never on an Instagram page.
- It happens **only once you trigger it** — the card asks first.
- It carries **no identifier, no cookie and no extra header**. Only what every
  HTTP connection transmits is sent, in particular the IP address.
- The answer is cached locally for at most 30 days, so it need not be fetched
  again each time the popup opens.

## 8. Licence state and browser sync

ExtensionPay stores the licence key and licence state in
`chrome.storage.sync`. If you have your browser's synchronisation switched on,
your browser vendor — Google, in the case of Chrome — uploads that record to
your browser account and downloads it to your other devices. This is exactly
the mechanism by which a purchase becomes available on a second device without
paying again. That transfer happens inside your browser account, not at the
provider.

## 9. Support

If you write to the address given above, your email address, your message and
everything you put in it are processed to deal with your request and stored at
Google (Gmail), the operator of that mailbox. The legal basis is Art. 6(1)(b)
GDPR for contractual matters and otherwise Art. 6(1)(f) GDPR, the legitimate
interest in answering enquiries. Messages are deleted once the matter is
settled and no statutory retention period applies.

## 10. Installation through the Chrome Web Store

The extension is distributed through the Chrome Web Store. The data arising
there — installation, updates, reviews — is processed by Google under its own
responsibility and its own privacy policy. The provider receives only
aggregated statistics with no personal reference.

## 11. Transfers to third countries

ExtensionPay is operated from the **United States**; Stripe and Google also
process data partly in the USA. A transfer to a third country therefore takes
place. It is based on Art. 6(1)(b) GDPR together with the safeguards used by
each provider under Art. 46 GDPR (standard contractual clauses), or on an
adequacy decision where the recipient is certified under one.

> **[To be completed before publication]** For each of the three recipients,
> the basis actually relied on must be evidenced. See [`README.md`](README.md),
> item 2.

## 12. Retention

| Data | Period |
| --- | --- |
| Preferences | until you change them or remove the extension |
| Insights daily figures | indefinitely in your browser, until you choose "Delete all" |
| Daily digests against double counting | until the day turns |
| Cached price list | at most 30 days |
| Licence state | for as long as the licence exists |
| Payment and invoice data at Stripe/ExtensionPay | per their rules and statutory tax retention periods |
| Support emails | until the matter is settled |

## 13. No analytics, no profiling

There is no analytics, no reach measurement, no cross-site or cross-device
tracking, no advertising, no sale of data and no automated decision-making
including profiling within the meaning of Art. 22 GDPR.

## 14. Your rights

You have the right of access (Art. 15), rectification (Art. 16), erasure
(Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and
objection (Art. 21 GDPR), and the right to withdraw consent at any time with
effect for the future.

Write to hamza68j7@gmail.com. Note that preferences and Insights figures never
reach the provider: you alone hold that data, directly in the popup.

You may also lodge a complaint with a supervisory authority. The competent one
is:

Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen  
Kavalleriestraße 2–4, 40213 Düsseldorf, Germany  
<https://www.ldi.nrw.de>

## 15. Changes

This policy will be adjusted when the extension or the law changes. The version
published at the time of your use applies; the date above states its status.

---

The German version in
[`datenschutzerklaerung.de.md`](datenschutzerklaerung.de.md) is authoritative.
This English version is provided for convenience only.
