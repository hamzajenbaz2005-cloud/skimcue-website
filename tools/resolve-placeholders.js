// Replaces the two placeholder passages with what could be confirmed from the
// providers' own pages on 8 December 2026, and narrows the remaining warning
// to the one recipient that could not be confirmed. One-shot; kept in the
// repository so the change is auditable.
const fs = require('fs');
const D = 'legal/src/datenschutzerklaerung.de.md';
const E = 'legal/src/datenschutzerklaerung.en.md';

function sub(file, from, to) {
  let s = fs.readFileSync(file, 'utf8');
  if (s.indexOf(to.split('\n')[0]) >= 0) { console.log('skip (done) ' + file); return; }
  if (s.split(from).length - 1 !== 1) throw new Error(file + ': anchor not unique');
  fs.writeFileSync(file, s.split(from).join(to));
  console.log('ok ' + file);
}

/* ---------------------------------------------------------- German, § 6 */

sub(D,
`> **[Vor Veröffentlichung zu ergänzen]** Der genaue Firmenname, die Anschrift
> und die Datenschutzerklärung von ExtensionPay sowie die für Sie zuständige
> Stripe-Gesellschaft sind aus den Vertragsunterlagen des Anbieterkontos zu
> übernehmen und hier namentlich einzutragen. Siehe
> [\`README.md\`](README.md), Punkt 1.`,
`**Wer die Empfänger sind.** ExtensionPay wird nach eigenen Angaben von Glen
Chiacchieri betrieben und ist in den Vereinigten Staaten ansässig. Nach den
Angaben auf extensionpay.com speichert der Dienst außer der E-Mail-Adresse
keine identifizierenden Daten und keine Kartendaten. Vertragspartner auf Seiten
von Stripe ist für Unternehmen im Europäischen Wirtschaftsraum nach Stripes
eigener Vertragsübersicht die **Stripe Payments Europe, Limited** (Irland);
Teile der Verarbeitung übernimmt die **Stripe, Inc.** in den USA.

**Google Analytics auf den Seiten von ExtensionPay.** ExtensionPay gibt an,
Google Analytics auf extensionpay.com einzusetzen, in Erweiterungen dagegen
nicht. Wenn Sie eine Testphase starten, kaufen oder eine Lizenz
wiederherstellen, verlassen Sie SkimCue und sind auf einer Seite dieses
Anbieters, auf der eine Analyse durch Google läuft, auf die der Anbieter von
SkimCue keinen Einfluss hat und von der er nichts erfährt.

> **[Noch offen]** ExtensionPay veröffentlicht unter extensionpay.com weder
> eine Datenschutzerklärung noch Nutzungsbedingungen oder ein Impressum
> (Stand 8. Dezember 2026). Es ließ sich deshalb nicht belegen, auf welche
> Garantie nach Art. 46 DSGVO sich die Übermittlung dorthin stützt und ob ein
> Auftragsverarbeitungsvertrag nach Art. 28 DSGVO besteht. Dieser Punkt wird
> geklärt, bevor der Verkauf beginnt.`);

/* --------------------------------------------------------- German, § 11 */

sub(D,
`ExtensionPay wird aus den **Vereinigten Staaten** betrieben; Stripe und Google
verarbeiten Daten ebenfalls teilweise in den USA. Damit findet eine
Übermittlung in ein Drittland statt. Sie stützt sich auf Art. 6 Abs. 1 lit. b
DSGVO in Verbindung mit den von den jeweiligen Anbietern verwendeten
Garantien nach Art. 46 DSGVO (Standardvertragsklauseln) beziehungsweise auf
einen Angemessenheitsbeschluss, soweit der Empfänger danach zertifiziert ist.

> **[Vor Veröffentlichung zu ergänzen]** Für jeden der drei Empfänger ist zu
> belegen, worauf die Übermittlung konkret gestützt wird. Siehe
> [\`README.md\`](README.md), Punkt 2.`,
`Alle drei Empfänger verarbeiten Daten auch in den **Vereinigten Staaten**.
Worauf sich die Übermittlung jeweils stützt, steht hier einzeln, weil es sich
einzeln unterscheidet:

| Empfänger | Grundlage der Übermittlung |
| --- | --- |
| **Stripe** | Die Stripe, Inc. ist nach dem EU-US-Datenschutzrahmen (EU-U.S. Data Privacy Framework) zertifiziert und erklärt dies in ihrer Datenschutzerklärung; daneben setzt Stripe die Standardvertragsklauseln der Europäischen Kommission ein. |
| **Google** | Die Google LLC ist nach dem EU-US-Datenschutzrahmen zertifiziert und erklärt dies in ihren Rahmenbedingungen für Datenübermittlungen; daneben stützt sich Google auf Angemessenheitsbeschlüsse und Standardvertragsklauseln. |
| **ExtensionPay** | Nicht belegt. Es ist keine Zertifizierung und keine Garantie nach Art. 46 DSGVO veröffentlicht. Die Übermittlung der E-Mail-Adresse stützt sich daher auf **Art. 49 Abs. 1 lit. b DSGVO**: sie ist erforderlich, um den Vertrag zu erfüllen, den Sie mit dem Start einer Testphase oder einem Kauf selbst angestoßen haben. Mehr als diese Adresse wird nicht übermittelt. |

> **[Noch offen]** Die Grundlage für die Übermittlung an ExtensionPay ist eine
> Auffangregelung, keine dauerhafte Lösung. Vor dem Verkaufsstart wird mit dem
> Anbieter geklärt, ob eine Garantie nach Art. 46 DSGVO und ein Vertrag nach
> Art. 28 DSGVO zustande kommen.`);

/* --------------------------------------------------------- English, § 6 */

sub(E,
`> **[To be completed before publication]** The exact company name, address and
> privacy policy of ExtensionPay, and the Stripe entity responsible for you,
> must be taken from the provider account's contract documents and named here.
> See [\`README.md\`](README.md), item 1.`,
`**Who the recipients are.** ExtensionPay states that it is run by Glen
Chiacchieri and it is based in the United States. According to extensionpay.com
the service stores no identifying data beyond the email address and no card
data. On the Stripe side, the contracting entity for businesses in the European
Economic Area is, per Stripe's own list of contracting entities,
**Stripe Payments Europe, Limited** (Ireland); part of the processing is done
by **Stripe, Inc.** in the USA.

**Google Analytics on ExtensionPay's pages.** ExtensionPay states that it runs
Google Analytics on extensionpay.com, though not inside extensions. So when you
start a trial, buy, or restore a licence, you leave SkimCue and are on a page
of that provider on which Google analytics runs — something SkimCue's provider
neither controls nor learns anything from.

> **[Still open]** ExtensionPay publishes no privacy policy, no terms and no
> imprint at extensionpay.com (as at 8 December 2026). It was therefore not
> possible to evidence which Art. 46 GDPR safeguard the transfer there relies
> on, or whether an Art. 28 GDPR processing agreement exists. This will be
> settled before anything goes on sale.`);

/* -------------------------------------------------------- English, § 11 */

sub(E,
`ExtensionPay is operated from the **United States**; Stripe and Google also
process data partly in the USA. A transfer to a third country therefore takes
place. It is based on Art. 6(1)(b) GDPR together with the safeguards used by
each provider under Art. 46 GDPR (standard contractual clauses), or on an
adequacy decision where the recipient is certified under one.

> **[To be completed before publication]** For each of the three recipients,
> the basis actually relied on must be evidenced. See [\`README.md\`](README.md),
> item 2.`,
`All three recipients also process data in the **United States**. What each
transfer relies on is set out one by one, because it differs one by one:

| Recipient | Basis for the transfer |
| --- | --- |
| **Stripe** | Stripe, Inc. is certified under the EU-U.S. Data Privacy Framework and says so in its privacy policy; alongside that, Stripe uses the European Commission's standard contractual clauses. |
| **Google** | Google LLC is certified under the EU-U.S. Data Privacy Framework and says so in its data transfer frameworks page; alongside that, Google relies on adequacy decisions and standard contractual clauses. |
| **ExtensionPay** | Not evidenced. No certification and no Art. 46 GDPR safeguard is published. The transfer of the email address therefore relies on **Art. 49(1)(b) GDPR**: it is necessary to perform the contract you yourself started by beginning a trial or buying. Nothing beyond that address is transferred. |

> **[Still open]** The basis for the transfer to ExtensionPay is a fallback,
> not a lasting answer. Before anything goes on sale, it will be settled with
> the provider whether an Art. 46 safeguard and an Art. 28 agreement can be
> put in place.`);
