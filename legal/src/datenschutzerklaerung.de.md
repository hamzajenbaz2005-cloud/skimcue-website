# Datenschutzerklärung

für die Browser-Erweiterung **SkimCue – Video Player Controls**

**Stand: 8. Dezember 2026**

---

## 1. Verantwortlicher

Hamza Jenbaz, Münsterstraße 231, 44534 Lünen, Deutschland  
E-Mail: hamza68j7@gmail.com  

Ein Datenschutzbeauftragter ist nicht zu benennen (Art. 37 DSGVO, § 38 BDSG):
es ist keine Person ständig mit der automatisierten Verarbeitung
personenbezogener Daten beschäftigt.

## 2. Der Grundsatz, und warum er überprüfbar ist

SkimCue hat **keinen eigenen Server**, kein Benutzerkonto, keine Analyse, kein
Tracking und keine Werbung. Die Erweiterung verlangt genau eine Berechtigung,
`storage`, für Ihre eigenen Einstellungen. Sie verlangt **keine**
Host-Berechtigungen und läuft ausschließlich auf `https://www.instagram.com/*`.
Sämtlicher ausgeführter Code ist im Paket enthalten; es wird kein Code aus dem
Netz nachgeladen.

Die Skripte, die auf Instagram-Seiten laufen, können das Netz **nicht**
erreichen: sie enthalten weder die Zahlungsbibliothek noch einen einzigen
`fetch`-Aufruf. Die automatisierte Testsuite durchsucht jedes einzelne dieser
Skripte danach und schlägt bei einem Treffer fehl. Jede Netzverbindung, die es
überhaupt gibt, geht vom Popup aus und nur dann, wenn Sie sie auslösen.

## 3. Verarbeitungen im Überblick

| Was | Wo | Wer bekommt es | Rechtsgrundlage |
| --- | --- | --- | --- |
| Einstellungen (Bedienleiste, Tastenkürzel, Lautstärke, Tempo) | nur Ihr Browser | niemand | Art. 6 Abs. 1 lit. b DSGVO |
| Insights (Nutzungszahlen, standardmäßig aus) | nur Ihr Browser | niemand | Art. 6 Abs. 1 lit. a DSGVO |
| E-Mail-Adresse für Testphase, Kauf und Lizenzprüfung | ExtensionPay, Stripe | Zahlungsdienstleister | Art. 6 Abs. 1 lit. b DSGVO |
| Zahlungsdaten (Karte o. Ä.) | ausschließlich Stripe | Stripe | Art. 6 Abs. 1 lit. b DSGVO |
| Lizenzstatus im Browser-Sync | ggf. Google | Google | Art. 6 Abs. 1 lit. b DSGVO |
| IP-Adresse bei der Preisabfrage | ExtensionPay | ExtensionPay | Art. 6 Abs. 1 lit. b, f DSGVO |
| Support-E-Mails | Ihr und unser E-Mail-Anbieter | Google (Gmail) | Art. 6 Abs. 1 lit. b, f DSGVO |

## 4. Einstellungen

Ihre Einstellungen liegen in `chrome.storage.local`, also im Speicher Ihres
eigenen Browserprofils. Sie verlassen dieses Profil nicht, werden nicht
synchronisiert und sind für den Anbieter nicht einsehbar. Mit dem Entfernen der
Erweiterung werden sie gelöscht.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO: ohne gespeicherte Einstellungen
gibt es die vertraglich geschuldete Funktion nicht. Das Ablegen dieser Daten in
Ihrem Endgerät ist nach § 25 Abs. 2 Nr. 2 TDDDG einwilligungsfrei, weil es für
den von Ihnen ausdrücklich gewünschten Dienst unbedingt erforderlich ist.

## 5. Insights

Insights ist **standardmäßig ausgeschaltet**. Solange es aus ist, läuft der
Zähler nicht und es wird kein einziger Schlüssel geschrieben – nicht einmal ein
Schema-Marker.

Wenn Sie es einschalten, werden **pro Tag sechs ganze Zahlen** gespeichert:
Anzahl Reels, Anzahl Stories, Verweildauer in Millisekunden, Abspielzeit,
Inhaltszeit und Anzahl Videobeiträge. Gespeichert wird nichts weiter: keine
URLs, keine Medien-IDs im Klartext, keine Bildunterschriften, keine
Benutzernamen, keine Vorschaubilder, keine Medien.

Damit ein Reel an einem Tag nur einmal gezählt wird, führt die Erweiterung
einen kurzen, pro Installation zufällig gesalzenen Hash der Medien-ID mit. Diese
Hashes werden beim Tageswechsel verworfen; der Export enthält weder die Hashes
noch das Salz.

Alles davon liegt ausschließlich in Ihrem Browserprofil. Es gibt dafür keinen
Server, keine Übertragung und keine Netzanfrage. Der Anbieter hat zu diesen
Zahlen **keinen Zugang**; er könnte sie auch auf Anfrage nicht vorlegen.

Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO, erteilt
durch das Einschalten des Schalters. Sie können sie jederzeit widerrufen, indem
Sie den Schalter wieder ausschalten; die Rechtmäßigkeit der bis dahin erfolgten
Verarbeitung bleibt unberührt. Mit „Alles löschen" im Reiter *Insights* löschen
Sie den Bestand unwiderruflich, „Exportieren" gibt ihn als JSON-Datei heraus.
Da dieser Browser die einzige Kopie hält, ist der Export zugleich die einzige
Sicherung.

## 6. Testphase, Kauf und Lizenzprüfung

Für die siebentägige Pro-Testphase und für den Kauf wird **ExtensionPay**
eingesetzt, dahinter steht **Stripe** als Zahlungsdienstleister.

- Für die Testphase und für den Kauf geben Sie auf einer Seite von
  ExtensionPay eine **E-Mail-Adresse** an. Für die Testphase sind **keine
  Zahlungsdaten** erforderlich.
- Mehr als diese E-Mail-Adresse gibt SkimCue nicht weiter: nicht, was Sie
  gesehen haben, nicht wie lange, nicht welches Instagram-Konto Sie nutzen und
  keine einzige Insights-Zahl. Der Lizenz-Code kann diese Schlüssel technisch
  nicht lesen.
- **Zahlungsdaten erreichen weder SkimCue noch den Anbieter.** Karten- und
  Zahlungsdaten werden ausschließlich von Stripe auf dessen eigenen Seiten
  erhoben und verarbeitet.
- Beim Aufruf dieser Seiten und bei jeder Lizenzprüfung werden technisch
  unvermeidbar Ihre **IP-Adresse** und Angaben Ihres Browsers an ExtensionPay
  übermittelt.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO: ohne diese Verarbeitung lässt
sich weder eine Testphase einrichten noch ein Kauf abwickeln noch eine Lizenz
wiederherstellen.

**Wer die Empfänger sind.** ExtensionPay wird nach eigenen Angaben von Glen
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
> geklärt, bevor der Verkauf beginnt.

## 7. Die einzige Netzanfrage der Erweiterung selbst

Die Erweiterung ruft an genau einer Stelle selbst etwas ab: die Liste der
verfügbaren Preise, damit das Popup den aktuellen Preis nennen kann.

- Sie geschieht **nur im Popup**, nie auf einer Instagram-Seite.
- Sie geschieht **erst, wenn Sie sie auslösen** – die Karte fragt vorher
  ausdrücklich nach.
- Sie trägt **keine Kennung, keinen Cookie und keinen zusätzlichen Header**.
  Übermittelt wird nur, was jede HTTP-Verbindung überträgt, insbesondere die
  IP-Adresse.
- Die Antwort wird lokal zwischengespeichert, höchstens 30 Tage lang, damit sie
  nicht bei jedem Öffnen erneut abgerufen werden muss.

## 8. Lizenzstatus und Browser-Sync

ExtensionPay legt den Lizenzschlüssel und den Lizenzstatus in
`chrome.storage.sync` ab. Wenn Sie die Synchronisierung Ihres Browsers
eingeschaltet haben, lädt Ihr Browserhersteller – bei Chrome also Google –
diesen Bestand in Ihr Browserkonto hoch und auf Ihre anderen Geräte herunter.
Genau das ist der Mechanismus, mit dem ein Kauf auf einem zweiten Gerät ohne
erneute Zahlung verfügbar wird. Diese Übertragung findet in Ihrem Browserkonto
statt, nicht beim Anbieter.

## 9. Support

Wenn Sie an die oben genannte Adresse schreiben, werden Ihre
E-Mail-Adresse, Ihre Nachricht und alles, was Sie darin mitteilen, zur
Bearbeitung Ihres Anliegens verarbeitet und bei Google (Gmail) gespeichert, dem
Anbieter dieses Postfachs. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO bei
Vertragsangelegenheiten, sonst Art. 6 Abs. 1 lit. f DSGVO an der Beantwortung
von Anfragen. Nachrichten werden gelöscht, sobald das Anliegen erledigt ist und
keine gesetzliche Aufbewahrungspflicht entgegensteht.

## 10. Installation über den Chrome Web Store

Die Erweiterung wird über den Chrome Web Store ausgeliefert. Die dabei
anfallenden Daten – Installation, Aktualisierung, Bewertungen – verarbeitet
Google in eigener Verantwortung nach seiner eigenen Datenschutzerklärung. Der
Anbieter erhält daraus nur aggregierte Statistiken ohne Personenbezug.

## 11. Übermittlung in Drittländer

Alle drei Empfänger verarbeiten Daten auch in den **Vereinigten Staaten**.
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
> Art. 28 DSGVO zustande kommen.

## 12. Speicherdauer

| Daten | Dauer |
| --- | --- |
| Einstellungen | bis Sie sie ändern oder die Erweiterung entfernen |
| Insights-Tageswerte | unbegrenzt in Ihrem Browser, bis Sie „Alles löschen" wählen |
| Tages-Hashes zur Doppelzählung | bis zum Tageswechsel |
| Zwischengespeicherte Preisliste | höchstens 30 Tage |
| Lizenzstatus | solange die Lizenz besteht |
| Zahlungs- und Rechnungsdaten bei Stripe/ExtensionPay | nach deren Vorgaben und den steuerlichen Aufbewahrungsfristen |
| Support-E-Mails | bis das Anliegen erledigt ist |

## 13. Keine Analyse, kein Profiling

Es findet keine Analyse, keine Reichweitenmessung, kein Tracking über Seiten
oder Geräte hinweg, keine Werbung, kein Verkauf von Daten und keine
automatisierte Entscheidungsfindung einschließlich Profiling im Sinne des
Art. 22 DSGVO statt.

## 14. Ihre Rechte

Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung
(Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit
(Art. 20) und Widerspruch (Art. 21 DSGVO) sowie das Recht, eine erteilte
Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen.

Wenden Sie sich dafür an hamza68j7@gmail.com. Beachten Sie, dass die
Einstellungen und die Insights-Zahlen den Anbieter nie erreichen: über diese
Daten verfügen allein Sie, unmittelbar im Popup.

Sie können sich außerdem bei einer Aufsichtsbehörde beschweren. Zuständig ist:

Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen  
Kavalleriestraße 2–4, 40213 Düsseldorf  
<https://www.ldi.nrw.de>

## 15. Änderungen

Diese Erklärung wird angepasst, wenn sich die Erweiterung oder die Rechtslage
ändert. Maßgeblich ist die bei Ihrer Nutzung veröffentlichte Fassung; das Datum
oben nennt den Stand.

---

Die deutsche Fassung ist maßgeblich. Die englische Übersetzung in
[`datenschutzerklaerung.en.md`](datenschutzerklaerung.en.md) dient nur der
Verständlichkeit.
