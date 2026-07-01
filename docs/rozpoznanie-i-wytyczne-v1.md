Nie. **QR-Online.pl nie jest jedyną ofertą „polskich kodów QR”**. Po głębszej kwerendzie widać co najmniej kilka polskich rozwiązań, ale trzeba je rozdzielić na trzy klasy: **dedykowane platformy QR**, **platformy link/QR z modułem dynamicznych QR** oraz **proste generatory statyczne / narzędzia poboczne**.

Najkrótszy wniosek: **QR-Online.pl / DQR.pl by RADEAL jest jedną z najczytelniejszych polskich ofert QR pod kątem RODO, ale nie jest jedyną. Najważniejszym kontrprzykładem jest SimpleQR od Veriori S.A.; dodatkowo są Uplau i Hopflow jako polskie platformy linkowo-analityczne z dynamicznymi QR.**

## Najmocniejsze polskie kandydaty

| Platforma                             | Właściciel / operator                                                                            | Charakter oferty                                                                                | RODO / lokalizacja danych                                                                                                                                                             | Ocena                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **QR-Online.pl**                      | RADEAL / w dokumentach miejscami „REDEAL” sp. z o.o.; dane KRS/NIP/REGON i adres w Michałowicach | Dedykowany generator QR, w tym dynamiczne kody, konto, statystyki, płatne plany                 | Polityka prywatności deklaruje przechowywanie danych klientów wyłącznie w EOG; jednocześnie wymienia m.in. Google Analytics/cookies                                                   | **Bardzo mocny kandydat**, ale trzeba wyjaśnić rozbieżność RADEAL/REDEAL w dokumentach |
| **DQR.pl**                            | Ten sam podmiot: RADEAL sp. z o.o.                                                               | Dynamiczne QR: tworzenie, zarządzanie, śledzenie użycia                                         | Regulamin/polityka powiązane z tym samym operatorem; mniej kompletna publiczna ekspozycja niż QR-Online                                                                               | **Nie osobna alternatywa**, raczej druga usługa tego samego operatora                  |
| **SimpleQR.pl / SimpleQR by Veriori** | Veriori S.A., polska spółka akcyjna, KRS 0000717939, NIP 7010801662                              | Dedykowana platforma dynamicznych QR: subskrypcje, analityka, personalizacja, dynamiczne treści | Na stronie znalazłem mocną identyfikację polskiej firmy i produktu; polityka prywatności SimpleQR była dostępna jako link, ale narzędzie nie wydobyło jej treści w czytelnych liniach | **Najważniejszy dowód, że QR-Online nie jest jedyne**                                  |
| **Uplau**                             | Dawid Szpojda, JDG w Polsce, NIP 7773458348                                                      | SaaS: skracanie linków, QR, transfer plików, analityka                                          | Deklaruje EOG jako zasadę, ale wskazuje podprocesorów typu Supabase, OVH, Cloudflare, Stripe, Google, Meta, Resend, ip-api; część transferów poza EOG zabezpieczana DPF/SCC           | **Realna polska alternatywa, ale bardziej „link/QR platform” niż czysty QR SaaS**      |
| **Hopflow.pl**                        | Bit9 Paweł Mirosławski, JDG w Polsce, NIP 9372436514                                             | Platforma do linków, dynamicznych QR, stron Bio, workspace’ów, własnych domen                   | Deklaruje infrastrukturę w UE; polityka mówi o Hetzner Niemcy, AWS Frankfurt, Fakturowni, ale też Stripe i Cloudflare z możliwym transferem do USA                                    | **Realna polska alternatywa, szczególnie dla QR + branded links**                      |

## Co dokładnie wyszło z weryfikacji

### 1. QR-Online.pl jest mocny, ale nie jest samotną wyspą

QR-Online podaje, że serwis prowadzi **Radeal sp. z o.o.** z adresem w Michałowicach, KRS 0000449093, NIP 9452171733 i REGON 122756670. ([QR Online][1]) W polityce prywatności ten sam zestaw KRS/NIP/REGON pojawia się przy nazwie **„REDEAL sp. z o.o.”**, co wygląda na literówkę lub niespójność dokumentów, ale przy due diligence warto poprosić ich o jednoznaczne potwierdzenie nazwy prawnej w umowie/DPA. ([QR Online][2])

Pod kątem RODO QR-Online deklaruje, że dane klientów są przechowywane **wyłącznie na terenie EOG**, choć jednocześnie polityka wskazuje podmioty zewnętrzne, m.in. hosting, płatności, mailing i narzędzia Google/cookies. ([QR Online][2]) Funkcyjnie to rzeczywiście platforma QR: generator, konto, zapisywanie kodów, dynamiczne QR, personalizacja i statystyki. ([QR Online][3])

DQR.pl wygląda na usługę z tej samej rodziny: dynamiczne QR do tworzenia, zarządzania i śledzenia użycia, ale również pod tym samym operatorem RADEAL sp. z o.o. ([dqr.pl][4]) Czyli: **DQR nie obala monopolu QR-Online, bo to najpewniej ten sam dostawca.**

### 2. Najważniejsza alternatywa: SimpleQR od Veriori S.A.

**SimpleQR** to już realny kontrprzykład wobec tezy, że QR-Online jest jedyną polską ofertą. Strona SimpleQR mówi wprost o „polskim generatorze QR” i wskazuje, że za narzędzie odpowiada **polska firma Veriori S.A.** ([simpleqr.pl][5]) Veriori opisuje SimpleQR jako narzędzie do dynamicznych kodów QR z edycją treści, statystykami skanowań, analizą urządzeń/lokalizacji i personalizacją. ([veriori.com][6])

To nie jest tylko landing marketingowy. GS1 Polska opisuje Veriori jako polską firmę technologiczną rozwijającą rozwiązania oparte na kodach QR od 2018 r. i wymienia **SimpleQR** jako generator kodów QR do codziennego użytku biznesowego. ([gs1pl.org][7]) Dane rejestrowe Veriori S.A. są łatwe do potwierdzenia: KRS 0000717939, NIP 7010801662, REGON 369471720, siedziba w Warszawie. ([imsig.pl][8])

Zastrzeżenie: nie udało mi się wydobyć pełnej treści polityki prywatności SimpleQR przez narzędzie — link istnieje, ale strona zwróciła pustą treść. Dlatego przy wyborze biznesowym trzeba poprosić Veriori o **DPA, listę podprocesorów i lokalizację hostingu**.

### 3. Uplau: polski produkt, QR + linki + analityka

**Uplau** nie jest czystą platformą QR, ale spełnia dużą część Twoich kryteriów: polski operator, SaaS, QR, analityka, RODO, dane w UE. Strona opisuje usługę jako platformę do skracania linków, kodów QR, transferu plików i analityki; darmowy plan obejmuje 5 kodów QR miesięcznie. ([uplau.com][9]) Osobna podstrona QR mówi o generatorze QR z analityką skanów. ([uplau.com][10])

W regulaminie operatorem jest **Dawid Szpojda, JDG w Polsce, NIP 7773458348**. ([uplau.com][11]) Polityka prywatności mówi, że co do zasady dane są przetwarzane w EOG, ale wskazuje też transfery poza EOG dla wybranych podmiotów, m.in. Google, Stripe, Meta, Cloudflare, Resend i ip-api.com. ([uplau.com][12]) To nie dyskwalifikuje usługi, ale oznacza, że hasło „dane w UE” trzeba czytać bardziej precyzyjnie: infrastruktura zasadnicza może być w UE, ale część podprocesorów może wiązać się z transferami poza EOG.

### 4. Hopflow.pl: dynamiczne QR jako część platformy branded links

**Hopflow.pl** także jest realną polską alternatywą, ale bliższą Bitly/Rebrandly niż klasycznemu „generatorowi QR”. Strona deklaruje: skracanie URL-i na własnej domenie, QR z logo, strony Bio, analitykę, „polska platforma, dane w EU”. ([hopflow.pl][13]) W funkcjach QR Hopflow podaje automatyczne QR dla każdego linka, zmianę destination bez dodruku i statystyki skanów. ([hopflow.pl][13])

Operatorem jest **Bit9 Paweł Mirosławski**, JDG w Polsce, NIP 9372436514. ([hopflow.pl][14]) Polityka prywatności wskazuje infrastrukturę Hetzner w Niemczech i AWS Frankfurt, ale też Stripe i Cloudflare z możliwym transferem do USA. ([hopflow.pl][15]) To może być dobra opcja, jeśli potrzebujesz dynamicznych QR powiązanych z własną domeną i linkami kampanijnymi.

## Inne polskie lub polskojęzyczne narzędzia — ale nie ta sama liga

**MojeQR.pl** oferuje statyczne i dynamiczne QR, w tym statystyki skanów i zmianę URL dla kodów dynamicznych. Regulamin mówi jednak, że operatorem jest osoba prywatna, a nie spółka, a serwis używa m.in. Google Safe Browse API i Cloudflare Turnstile. ([MojeQR.pl][16]) Do prostych zastosowań może być OK, ale przy zakupie biznesowym jest słabsze due diligence niż przy spółce z pełną dokumentacją.

**eTechnologie** ma darmowy statyczny generator QR prowadzony przez polską spółkę eTechnologie sp. z o.o.; sama strona podkreśla, że QR-y są statyczne, działają bezterminowo i bez opłat. ([eTechnologie][17]) To jednak nie jest platforma dynamicznych QR. Dodatkowo polityka prywatności eTechnologie wymienia odbiorców takich jak Cloudflare i Google, więc nie jest to „czyste EU-only” w sensie całej strony/usługi. ([eTechnologie][18])

**Codeon** ma prosty generator QR przy sklepie/narzędziach związanych z kodami kreskowymi; operatorem jest Codeon sp. z o.o. z Poznania. ([codeon.net.pl][19]) To raczej generator statyczny / narzędzie pomocnicze, nie pełna platforma dynamicznych QR.

**AnoMail** generuje kody QR, również dynamiczne/personalizowane, ale jako część desktopowego narzędzia do e-mail marketingu, nie jako niezależny SaaS QR. Operator to polski podmiot AnoMail SOFTWARE dr Przemysław Rusiecki. ([AnoMail - Oprogramowanie do e-mailingów][20])

Są też rozwiązania branżowe: **Calendesk** generuje QR do rezerwacji wizyt, ale to funkcja platformy bookingowej, nie ogólny generator QR. ([calendesk.com][21]) **Proposta** oferuje dynamiczne QR i tracking w kontekście ofert samochodowych, ale to pionowy SaaS dla dealerów/autohandlu, a nie ogólna platforma QR. ([Proposta][22])

## EU, ale nie polskie

Jeżeli kryterium „polski właściciel” można poluzować do „UE + RODO”, wtedy warto znać **QR Planet**. Operatorem jest **QR Planet GmbH z Wiednia**, a polityka prywatności wskazuje hosting u Hetzner Online GmbH w Niemczech i brak przetwarzania w państwach trzecich. ([qrplanet.com][23]) To dobry europejski benchmark, ale nie spełnia warunku polskiego właściciela.

## Konkluzja

**Nie, QR-Online.pl nie jest jedyną polską ofertą kodów QR.**
Jeśli mówimy o **dedykowanych polskich platformach QR**, najważniejsza para do porównania to:

1. **QR-Online.pl / DQR.pl — RADEAL sp. z o.o.**
2. **SimpleQR — Veriori S.A.**

Jeśli dopuszczasz platformę szerszą, gdzie QR jest częścią warstwy linków, kampanii, analityki i własnych domen, dochodzą:

3. **Uplau**
4. **Hopflow.pl**

Do wdrożenia biznesowego z wymaganiami RODO zrobiłbym shortlistę: **QR-Online, SimpleQR, Hopflow, Uplau**. Potem poprosiłbym każdego dostawcę o: DPA, listę podprocesorów, regiony hostingu, retencję logów skanów, sposób anonimizacji IP, eksport/usunięcie danych oraz gwarancję działania dynamicznych QR po zakończeniu subskrypcji.

[1]: https://www.qr-online.pl/kontakt "Kontakt"
[2]: https://www.qr-online.pl/prywatnosc "Polityka prywatności"
[3]: https://www.qr-online.pl/generuj?utm_source=chatgpt.com "Darmowy generator kodów QR - Adres URL"
[4]: https://dqr.pl/ "Dynamiczne Kody QR"
[5]: https://www.simpleqr.pl/ "Generator QR kodów SimpleQR"
[6]: https://www.veriori.com/blog-o-kodach-qr-simpleqr/10-pomys%C5%82%C3%B3w-na-u%C5%BCycie-qr-kod%C3%B3w-w-twojej-kampanii-marketingowej?hsLang=pl "10 pomysłów na użycie QR kodów w Twojej kampanii marketingowej"
[7]: https://gs1pl.org/partnerzy/veriori-s-a/?utm_source=chatgpt.com "Katalog Partnerów: Veriori SA - GS1 Polska"
[8]: https://www.imsig.pl/krs/0000717939?utm_source=chatgpt.com "VERIORI SA (KRS 0000717939) - Ogłoszenia i wpisy do ..."
[9]: https://uplau.com/ "Skracanie linków, kody QR i transfer plików | Uplau"
[10]: https://uplau.com/generator-kodow-qr/ "Generator kodów QR z analityką | Uplau"
[11]: https://uplau.com/regulamin-uplau/ "Regulamin Uplau -"
[12]: https://uplau.com/privacy-policy/ "Privacy Policy -"
[13]: https://hopflow.pl/ "Zarządzanie linkami, dynamiczne QR i strony Bio | Panel dla firm i twórców"
[14]: https://hopflow.pl/regulamin "Regulamin — hopflow.pl"
[15]: https://hopflow.pl/polityka-prywatnosci "Polityka prywatności — hopflow.pl"
[16]: https://mojeqr.pl/page/regulamin "Regulamin - MojeQR.pl"
[17]: https://etechnologie.pl/narzedzia/generator-qr-kodow/ "Darmowy generator kodów QR online - bez rejestracji | eTechnologie"
[18]: https://etechnologie.pl/polityka-prywatnosci/ "Polityka prywatności | eTechnologie"
[19]: https://www.codeon.net.pl/qr-generator?seo=149&type=QR&view=bardcode "Generator kodów kreskowych QR"
[20]: https://anomail.pl/generator-kodow-qr/ "Generator kodów QR (Quick Response) | AnoMail Software"
[21]: https://calendesk.com/pl/darmowy-generator-kodow-qr-do-rezerwacji-wizyt "Darmowy Generator Kodów QR do Rezerwacji Wizyt | Calendesk"
[22]: https://proposta.pl/regulamin/ "Regulamin – Proposta"
[23]: https://qrplanet.com/aboutus "About Us | QR Planet"


Tak: **jest tu realna luka rynkowa**, ale nie tam, gdzie intuicyjnie mogłoby się wydawać. Rynek nie cierpi na brak „generatorów QR”. Cierpi na brak **taniego, polskiego, EOG-hostowanego, wiarygodnego systemu do mierzenia przejść offline → online**, który ma prostotę narzędzia dla JDG, a nie panelu dla korporacyjnego performance teamu.

## 1. Najważniejszy wniosek

Dla mikrofirm, freelancerów, lokali usługowych, restauracji, sprzedawców, trenerów, eventów i małych e-commerce **kod QR sam w sobie nie jest produktem**. Produktem jest obietnica:

> „Wydrukuję to raz. Link nie zniknie. Będę mógł zmienić cel. Zobaczę, czy ktoś skanuje. Zrozumiem, które materiały działają. Nie będę musiał znać GA4, UTM, GCLID, RODO i API Google Ads.”

Na tym można zbudować ofertę market-breakerową.

W Polsce jest już kilka istotnych punktów odniesienia. **QR-Online/DQR** obsługuje klasyczne dynamiczne QR; **Uplau** idzie w linki + QR + pliki + analitykę; **Hopflow** pozycjonuje się jako polska platforma link management z danymi w UE, własną domeną, fakturą VAT w PLN i passthrough `gclid/fbclid`; **Cuttly** to bardzo ważny gracz, bo jest polskim właścicielsko narzędziem globalnym: właścicielem jest Patryk Rumiński / Web Room Studio z Gdańska, a produkt łączy short links, QR, branded links, link analytics, API, kampanie i integracje. ([Cuttly][1])

## 2. Wielkość praktycznego rynku: dlaczego JDG i mikrofirmy są dobrym celem

To nie jest nisza „dla marketerów”. To może być narzędzie dla bardzo szerokiego rynku mikroprzedsiębiorców. GUS podał, że w I kwartale 2026 r. w Polsce było **2 872 113 aktywnych przedsiębiorstw**. PARP wskazuje, że MŚP stanowią **99,8% firm**, a mikroprzedsiębiorstwa **97,2%**, czyli około 2,3 mln podmiotów; dodatkowo 77,5% mikrofirm to podmioty jednoosobowe. ([Główny Urząd Statystyczny][2])

To ważne, bo ten klient zwykle nie kupuje „platformy marketing automation”. On chce: kod na wizytówkę, kod na ulotkę, link do oferty PDF, kod na stolik, link do opinii Google, QR na opakowanie, link do formularza, katalogu, menu, vCard, bookingu albo landing page’a. I chce wiedzieć, czy ktoś cokolwiek zrobił.

## 3. Pain-point nr 1: „wydrukowałem QR i teraz boję się, że przestanie działać”

To jest najsilniejszy ból. QR jest często używany na nośnikach fizycznych: wizytówkach, opakowaniach, menu, ulotkach, naklejkach, katalogach, plakatach, standach. Gdy kod dynamiczny przestaje działać, problem nie jest cyfrowy, tylko fizyczno-kosztowy: trzeba wymienić druk, naklejki, opakowania albo materiały.

Widać to w pytaniach użytkowników typu „kod QR wygasł?”, gdzie osoba opisuje użycie QR jako zamiennika wizytówki na naklejkach i przedmiotach osobistych. ([Reddit][3]) Widać to też w poradnikach branżowych: statyczny QR jest trwały, ale nieedytowalny; dynamiczny daje zmianę celu, ale zależy od usługi pośredniczącej. The QR Code Generator pisze wprost, że dynamiczne kody są zwykle związane z planem płatnym lub trialem i trzeba utrzymać plan, aby zachować możliwość skanowania; Lokal360 ostrzega, że darmowe dynamiczne generatory mogą wygasić kod, dołożyć reklamę albo wymusić opłatę po czasie. ([the-qrcode-generator.com][4])

**Wniosek produktowy:** hasło „trwałe, nieznikające kody QR” może być bardzo mocnym wyróżnikiem, ale musi być prawnie i technicznie precyzyjne. Najlepszy claim nie brzmi „QR na zawsze”, tylko:

> „Kod pozostaje aktywny nawet po zakończeniu planu; tracisz tylko edycję i analitykę.”

DQR już ma taki mechanizm: po zakończeniu usługi dynamiczne QR nadal kierują do docelowych adresów, ale bez zbierania statystyk i bez edycji. To jest dobry benchmark rynkowy. ([dqr.pl][5])

## 4. Pain-point nr 2: „zmienia się menu, oferta, promocja, formularz — a druk już poszedł”

Drugi podstawowy ból to **brak możliwości zmiany celu po druku**. Dla restauracji to menu i promocje. Dla usługodawcy — cennik, formularz, booking. Dla B2B — oferta PDF, case study, landing page. Dla eventu — agenda, mapa, feedback form. Lokal360 ujmuje to prosto: statyczny QR ma link zaszyty na stałe, a dynamiczny można przekierować bez przedruku; w lokalu to różnica między jednym wydrukiem na lata a ciągłym drukowaniem od nowa. ([Lokal360.pl][6])

Uplau buduje cały język wokół tego zastosowania: QR do linków, ofert, menu, plików, ulotek, wizytówek, plakatów, prezentacji, wydarzeń i sprzedaży B2B. ([uplau.com][7])

**Wniosek produktowy:** klienta nie trzeba edukować słowami „dynamiczny QR”. Lepiej sprzedaje się zdanie:

> „Zmieniasz link bez ponownego druku.”

To jest komunikat dla JDG, lokali, salonów beauty, gabinetów, trenerów, fotografów, małych sklepów i organizatorów wydarzeń.

## 5. Pain-point nr 3: „offline jest czarną dziurą — nie wiem, czy ulotka, plakat albo wizytówka działa”

To jest rdzeń popytu marketingowego. QR ma sens nie dlatego, że jest ładny. Ma sens, bo robi z offline’u coś mierzalnego.

Drukomat pisze o QR w reklamie zewnętrznej jako sposobie mierzenia efektu ROPO i podkreśla, że zaszyty link powinien mieć parametry UTM oraz wymaga skonfigurowanego Google Analytics. ([Drukomat][8]) Uplau mówi podobnie z perspektywy produktu: „sprawdź, czy ktoś faktycznie zeskanował”, „które materiały działają najlepiej”, „ulotki, menu, wizytówki albo plakaty”. ([uplau.com][7])

Pain jest bardzo konkretny:

* właściciel lokalu nie wie, czy kod na stoliku był używany;
* freelancer nie wie, czy wizytówka z QR wygenerowała wejścia;
* mały B2B nie wie, czy oferta PDF została otwarta;
* event nie wie, czy uczestnicy weszli w ankietę;
* sklep nie wie, czy QR na opakowaniu kieruje ruch;
* agencja nie ma prostego raportu dla klienta.

**Wniosek produktowy:** podstawowa analityka powinna odpowiadać nie na pytanie „ile było eventów”, tylko:

> „Który materiał działa?”

Dlatego dane powinny być organizowane wokół **kampanii i nośników**: „ulotka A”, „plakat recepcja”, „wizytówka targi”, „stolik 7”, „opakowanie partia 06/2026”, „katalog premium”.

## 6. Pain-point nr 4: GA4, UTM i Google Ads są zbyt trudne dla małych firm

To jest duża luka. W teorii wystarczy UTM + GA4. W praktyce dla JDG to często bariera nie do przejścia.

Analytics Mania tłumaczy, że narzędzia analityczne nie rozpoznają automatycznie ruchu z QR, jeśli link nie jest otagowany; bez UTM ruch może wpadać jako direct. ([Analytics Mania][9]) Na Reddicie użytkownik Google Analytics opisuje typowy problem: wygenerował QR z kampanijnym URL-em, ale nie widzi liczby użyć/skanów w Google Analytics i prosi o pomoc. ([Reddit][10])

Integracja z Google Ads jest jeszcze trudniejsza. Google Ads API wymaga dla importu offline conversions m.in. identyfikatora kliknięcia typu GCLID/GBRAID/WBRAID albo innych danych w odpowiednim modelu; Google od 15 czerwca 2026 r. przenosi nowych adoptujących offline conversion import w stronę Data Manager API. ([Google for Developers][11]) GA4 Measurement Protocol pozwala wysyłać eventy server-to-server i offline interactions, ale Google podkreśla, że ma on uzupełniać tagowanie, a nie je zastępować. ([Google for Developers][12])

**Wniosek produktowy:** „integracja z Google Ads” nie powinna być obiecywana jako magiczny przycisk. Realistyczny model produktu:

1. **MVP:** automatyczne UTM-y, eksport CSV, raport kampanii, webhook/API.
2. **V2:** GA4 Measurement Protocol dla eventów typu `qr_scan`, `shortlink_click`, `file_download`, ale z jasną dokumentacją ograniczeń.
3. **V3:** Google Ads Data Manager / enhanced conversions for leads, ale tylko tam, gdzie klient zbiera leady i ma podstawę prawną na przetwarzanie danych.

Największa okazja nie jest w tym, by małemu klientowi dać API Google. Okazja jest w tym, by ukryć tę złożoność pod prostym językiem: „pokaż mi, które kody i linki dają wejścia/leady”.

## 7. Pain-point nr 5: skrócone linki i QR budzą nieufność

To rośnie. Krótkie linki są wygodne, ale ukrywają cel. Kod QR również ukrywa cel. To jest problem zaufania i bezpieczeństwa.

Gov.pl opisuje quishing jako oszustwo, w którym spreparowany kod QR prowadzi do fałszywej strony lub malware, i podkreśla, że cechą QR jest niewidoczność ukrytego adresu. ([Gov.pl][13]) CERT Polska w maju 2026 ostrzegał przed kampanią, w której fałszywy e-mail z kodem QR prowadził do strony przypominającej Microsoft 365 w celu wyłudzenia hasła. ([moje.cert.pl][14]) Podobny problem dotyczy krótkich linków: TechFormator wskazuje, że największą wadą shortlinków jest to, że użytkownik nie wie, dokąd prowadzą, zanim kliknie. ([TechFormator][15])

Do tego dochodzi e-mail marketing. Naffy pisze, że skrócone linki typu bit.ly/tinyurl mogą pogarszać dostarczalność, bo ukrywają cel i są często używane w spamie/phishingu; efektem może być spam folder, niższy open rate, niższa klikalność i gorsze wyniki sprzedażowe. ([naffy kontakt][16])

**Wniosek produktowy:** market-breaker musi rozwiązać zaufanie, nie tylko analitykę. Kluczowe funkcje:

* własna domena klienta: `link.firma.pl/oferta`, `qr.firma.pl/menu`;
* publiczna strona preview: „ten kod prowadzi do…”
* weryfikacja domeny i certyfikat SSL;
* brak losowych, podejrzanych domen w materiałach drukowanych;
* status „verified business QR”;
* możliwość dodania nazwy firmy i favicony na stronie pośredniej;
* tryb bezpiecznego przekierowania dla wrażliwych zastosowań.

Hopflow już dobrze rozumie ten problem: porównuje się z Bitly/Rebrandly przez pryzmat danych w UE, faktury VAT w PLN, własnej domeny i passthrough `gclid/fbclid`. ([hopflow.pl][17]) Uplau też eksponuje własną domenę jako sposób budowania zaufania i profesjonalnego wyglądu linków. ([uplau.com][18])

## 8. Pain-point nr 6: „zagraniczne narzędzia są albo zbyt drogie, albo zbyt obce, albo zbyt enterprise”

Bitly jest globalnym standardem, ale nie jest idealnym benchmarkiem dla polskiej JDG. Oficjalny opis planu Free 2026 mówi o 5 short linkach miesięcznie, 2 kodach QR i 1000 requestów API miesięcznie; click analytics, branded domains i redirects zaczynają się od planu Core za 10 USD/mies. ([Bitly][19]) Zewnętrzne porównania podkreślają, że darmowe limity są małe, brak własnej domeny ogranicza zaufanie, a analityka w darmowym planie jest zbyt płytka dla marketerów. ([Linkly][20])

Polski klient mikro ma też przyziemne wymagania: faktura VAT, płatność w PLN, prosty regulamin, polski support, brak konieczności rozmowy z salesem, brak USD/EUR, brak korporacyjnej nadbudowy.

**Wniosek produktowy:** oferta może wygrać nie funkcjami premium, lecz **proporcją ceny do spokoju**. Dobry próg wejścia to np.:

* free: statyczne QR + 3 dynamiczne testowe + podstawowe statystyki;
* 9–19 zł/mies.: 20–50 linków/QR, podstawowa analityka, eksport CSV;
* 29–49 zł/mies.: własna domena, UTM builder, kampanie, API/webhooki;
* agency: wiele workspace’ów, white label, raport PDF/CSV, domeny klientów.

DQR pokazuje, że cena 19 zł/mies. za pakiet S jest realnym polskim punktem odniesienia, z 10 dynamicznymi QR, nielimitowanymi skanami, edycją URL i 1000 statystyk skanów miesięcznie. ([dqr.pl][5]) QR-Online ma natomiast pakiety z limitami dynamicznych i statycznych kodów oraz 30-dniowy okres testowy. ([QR Online][21])

## 9. Pain-point nr 7: RODO, EOG i „nie chcę danych klientów w niejasnym SaaS-ie”

To nie zawsze jest ból wypowiadany przez mikroprzedsiębiorców wprost, ale jest mocnym argumentem zakupowym dla B2B, agencji, placówek medycznych, edukacyjnych, eventów, hoteli, retailu i firm pracujących z większymi klientami.

Cuttly ma polskiego administratora danych w Gdańsku i deklaruje przetwarzanie zgodnie z RODO, ale polityka prywatności wymienia także kategorie dostawców, cookies, narzędzia marketingowe i social media. ([Cuttly][22]) Hopflow wprost pozycjonuje się jako „dane w UE (RODO)” i „faktura VAT w PLN” kontra Bitly/Rebrandly. ([hopflow.pl][17])

**Wniosek produktowy:** samo „RODO” nie wystarczy. Trzeba sprzedawać **konkretną architekturę zaufania**:

* hosting w EOG;
* jawna lista podprocesorów;
* DPA do pobrania jednym kliknięciem;
* retencja danych konfigurowalna: 30/90/365 dni;
* anonimizacja IP;
* tryb cookieless analytics;
* eksport i usunięcie danych;
* brak sprzedaży danych reklamowych;
* możliwość działania bez Google Analytics.

To może być bardzo mocny argument przeciwko narzędziom globalnym.

## 10. Pain-point nr 8: „chcę prostych raportów, nie kolejnego dashboardu”

Małe firmy nie chcą kolejnego panelu analitycznego. Chcą odpowiedzi. Uplau już formułuje to językiem „nie zgaduj, czy ktoś kliknął, zeskanował albo pobrał materiał”. ([uplau.com][23])

Produkt powinien więc generować automatyczne raporty:

* „Najlepszy kod w tym miesiącu”;
* „Która ulotka działała?”;
* „Ile osób zeskanowało menu?”;
* „Ile osób pobrało ofertę?”;
* „Który kanał: QR, SMS, e-mail, social?”;
* „Czy kampania offline dowiozła wejścia?”;
* „Eksport do CSV dla agencji / Google Sheets / Looker Studio”.

To jest szczególnie ważne dla freelancerów i JDG, którzy sprzedają usługi B2B: fotografów, trenerów, konsultantów, architektów, copywriterów, agentów nieruchomości, kosmetologów, dietetyków, edukatorów, doradców, małych software house’ów, producentów żywności, rękodzielników premium.

## 11. Największa luka rynkowa: „tani polski Bitly/QR dla offline-first small business”

Polskie platformy istnieją, ale pozycjonują się różnie:

* **QR-Online/DQR**: raczej klasyczne dynamiczne QR.
* **Uplau**: prosty zestaw linki + QR + pliki + analityka.
* **Hopflow**: link management, własne domeny, EU/RODO, passthrough `gclid/fbclid`.
* **Cuttly**: najszerszy globalny polski gracz, bardzo mocny w link management, API, kampaniach, QR i analityce.
* **SimpleQR/Veriori**: ważny polski gracz QR, choć wymagałby osobnego due diligence dokumentów RODO/DPA.

Luka jest pomiędzy nimi:

> **„Narzędzie dla ludzi, którzy drukują rzeczy i chcą wiedzieć, czy działały.”**

Nie „enterprise link management”. Nie „ładny generator QR”. Tylko **offline marketing measurement dla mikrofirm**.

## 12. Proponowana pozycja market-breakera

Najmocniejszy positioning:

> **Polska platforma do trwałych kodów QR i krótkich linków dla małych firm. Drukujesz raz, zmieniasz kiedy chcesz, mierzysz bez GA4. Dane w EOG. Faktura w PLN.**

Albo ostrzej:

> **QR-y, które nie znikają. Linki, którym klient ufa. Statystyki, które rozumie właściciel firmy.**

## 13. Funkcje MVP, które faktycznie odpowiadają na pain-points

**Must-have:**

1. dynamiczne QR z gwarancją aktywnego przekierowania po końcu subskrypcji;
2. shortlinki pod domeną platformy + opcjonalna własna domena;
3. automatyczne UTM-y bez znajomości GA4;
4. statystyki: skany, kliknięcia, unikalne wejścia, czas, urządzenia, kraj/miasto w wersji zagregowanej;
5. kampanie i nośniki: „ulotka”, „plakat”, „wizytówka”, „menu”, „opakowanie”;
6. eksport CSV;
7. API/webhook dla droższych planów;
8. panel po polsku, faktury VAT w PLN;
9. DPA, lista podprocesorów, hosting EOG;
10. tryb cookieless / anonimizowany domyślnie.

**Differentiators:**

1. „Permanent Redirect Guarantee” — jasna polityka: link/QR działa dalej nawet bez aktywnego planu;
2. „Ads Safe Mode” — zachowanie `gclid`, `fbclid`, `utm_*`;
3. „Verified QR Preview” — zwiększenie zaufania skanującego;
4. „QR dla opinii Google” — gotowe flow dla restauracji, salonów, usług;
5. „Oferta PDF z pomiarem pobrań” — idealne dla B2B i freelancerów;
6. „Raport dla klienta agencji” — PDF/CSV/Looker Studio;
7. „No-GA mode” — prosty raport bez Google Analytics;
8. „GA4 mode” — automatyczne UTM-y + opcjonalny Measurement Protocol;
9. „Google Ads ready” — eksport danych leadów i dokumentacja pod Data Manager/enhanced conversions, bez obiecywania cudów.

## 14. Najbardziej obiecujące segmenty popytu

**1. Freelancerzy i JDG B2B**
Największy fit: portfolio, oferta PDF, vCard, konsultacje, formularz kontaktowy, lead magnet. Ból: brak wiedzy, czy wizytówka/link/oferta działa.

**2. Lokale usługowe i beauty/health/wellness**
QR do rezerwacji, opinii Google, cennika, promocji, regulaminu, voucherów. Ból: zmiany w ofercie i brak pomiaru offline.

**3. Gastronomia i kawiarnie**
Menu, opinie Google, promocje, happy hours, lojalność. Ból: zmienne menu i niechęć do przedruku. Lokal360 trafia dokładnie w ten problem. ([Lokal360.pl][6])

**4. Mały retail i e-commerce**
QR na opakowaniu, wkładce, paragonie, katalogu, ulotce, stoisku. Ból: połączenie sprzedaży fizycznej z online.

**5. Eventy, szkolenia, targi**
Agenda, feedback, materiały po wydarzeniu, lead capture. Ból: dużo kodów, dużo nośników, krótki czas, potrzeba szybkiego raportu.

**6. Agencje marketingowe obsługujące małe firmy**
Ból: klient pyta „czy ulotki działały?”, a agencja nie ma prostego, taniego, polskiego narzędzia do raportowania.

## 15. Ryzyka i pułapki

Największe ryzyko: wejść w rynek jako „kolejny generator QR”. To byłby błąd. Generator QR jest commodity.

Drugie ryzyko: obiecać „integrację z Google Ads” bez kontroli nad realnym łańcuchem danych. Google Ads offline conversions wymaga odpowiednich identyfikatorów, danych leadowych, zgód i coraz bardziej przechodzi w kierunku Data Manager API; to nie jest prosty eksport skanów QR. ([Google Ads Developer Blog][24])

Trzecie ryzyko: tracking agresywny prywatnościowo. Na rynku „RODO/EOG” lepiej wygra produkt, który domyślnie daje **minimalistyczną, zagregowaną, zrozumiałą analitykę**, a dopiero później pozwala włączyć bardziej zaawansowane integracje.

## 16. Rekomendacja strategiczna

Wejdź nie jako „polski generator kodów QR”, tylko jako:

> **mały system mierzenia skuteczności materiałów offline dla polskich mikrofirm.**

Produkt powinien zaczynać się od QR i krótkich linków, ale narracyjnie sprzedawać:

* spokój: „nie zniknie”;
* kontrolę: „zmienisz po druku”;
* wiedzę: „zobaczysz, czy działa”;
* zaufanie: „Twoja domena, nie podejrzany shortlink”;
* zgodność: „EOG, RODO, faktura VAT”;
* prostotę: „bez GA4, chyba że chcesz”.

To jest rynek, na którym nie trzeba pobić Cuttly funkcjami. Trzeba pobić wszystkich **językiem, prostotą i gwarancją trwałości dla offline’u**.

[1]: https://cutt.ly/terms "Terms of Service - Cuttly | Link Management Platform"
[2]: https://stat.gov.pl/obszary-tematyczne/podmioty-gospodarcze-wyniki-finansowe/przedsiebiorstwa-niefinansowe/przedsiebiorstwa-aktywne-w-1-kwartale-2026-r-%2C42%2C6.html "Główny Urząd Statystyczny / Obszary tematyczne / Podmioty gospodarcze. Wyniki finansowe / Przedsiębiorstwa niefinansowe / Podmioty gospodarcze według rodzajów i miejsc prowadzenia działalności w 2015 roku"
[3]: https://www.reddit.com/r/qrcode/comments/n7f3v0/i_messed_upqr_code_expired/?tl=pl "Zawarzyłem... Kod QR wygasł? : r/qrcode"
[4]: https://www.the-qrcode-generator.com/pl/dynamic-qr-code "Tworzenie dynamicznych kodów QR za darmo"
[5]: https://dqr.pl/ "Dynamiczne Kody QR"
[6]: https://lokal360.pl/blog/dynamiczny-kod-qr-vs-statyczny/ "Dynamiczny kod QR vs statyczny: co wybrać do lokalu"
[7]: https://uplau.com/generator-kodow-qr/ "Generator kodów QR z analityką | Uplau"
[8]: https://www.drukomat.pl/blog/projektuj-drukuj-mierz-skutecznosc-kody-qr-w-reklamie-zewnetrznej/ "Projektuj, drukuj, mierz skuteczność! Kody QR w reklamie zewnętrznej - Blogomat - blog drukarni internetowej drukomat.pl"
[9]: https://www.analyticsmania.com/post/track-qr-codes-with-google-analytics-4/ "How to Track QR Codes with Google Analytics 4"
[10]: https://www.reddit.com/r/GoogleAnalytics/comments/piwy79/how_to_use_google_analytics_to_see_how_many/?tl=pl "Jak używać Google Analytics, aby zobaczyć, ile osób zeskanowało mój kod QR : r/GoogleAnalytics"
[11]: https://developers.google.com/google-ads/api/samples/upload-offline-conversion "Upload offline conversion  |  Google Ads API  |  Google for Developers"
[12]: https://developers.google.com/analytics/devguides/collection/protocol/ga4 "Measurement Protocol  |  Google Analytics  |  Google for Developers"
[13]: https://www.gov.pl/web/baza-wiedzy/quishing---oszustwo-z-wykorzystaniem-kodow-qr "Quishing - oszustwo z wykorzystaniem kodów QR - Baza wiedzy - Portal Gov.pl"
[14]: https://moje.cert.pl/komunikaty/2026/64/nowe-zasady-w-firmie-oszusci-wykorzystuja-kody-qr/ "
            
             „Nowe zasady w firmie” - oszuści wykorzystują kody QR
        – moje.cert.pl"
[15]: https://techformator.pl/czy-skracacze-linkow-sa-bezpieczne/ "Czy skracacze linków są bezpieczne? | TechFormator"
[16]: https://help.naffy.io/dlaczego-skrocone-linki-np-bit-ly-sa-blokowane-w-mailach/ "Dlaczego linki (np. bit.ly) są blokowane w mailach?"
[17]: https://hopflow.pl/ "Zarządzanie linkami, dynamiczne QR i strony Bio | Panel dla firm i twórców"
[18]: https://uplau.com/wlasna-domena/ "Własna domena do skracania linków | Uplau"
[19]: https://bitly.com/blog/bitly-free-plan/ "What's included in Bitly's free plan? (2026)"
[20]: https://linklyhq.com/pl/blog/bitly-free-plan "Darmowy plan Bitly: Co otrzymujesz i czego nie otrzymujesz (2026) — Linkly"
[21]: https://www.qr-online.pl/cennik "Cennik"
[22]: https://cutt.ly/privacy "Privacy Policy - Cuttly"
[23]: https://uplau.com/analityka/?utm_source=chatgpt.com "Analityka linków, QR i pobrań - Uplau"
[24]: https://ads-developers.googleblog.com/2026/05/changes-to-offline-click-conversion.html "
Google Ads Developer Blog: Changes to Offline Click Conversion Import Support in the Google Ads API
"
