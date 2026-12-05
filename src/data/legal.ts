/**
 * Privacy policy and terms of use (adapted from the sister site; this site has no AI feature).
 * The Polish text is the original and prevails. Block = paragraph string or list of strings.
 * Inline links: [text](url). Bump LEGAL_VERSION and the date on every material change.
 */
export const LEGAL_VERSION = '1.1';
export const LEGAL_DATE = { en: 'December 5, 2026', pl: '5 grudnia 2026 r.' };
export const CONTACT = 'hi@muszarski.com';

type Block = string | string[];
export interface LegalDoc { title: string; intro: string; sections: { h: string; body: Block[] }[] }

export const privacy: Record<'en' | 'pl', LegalDoc> = {
  pl: {
    title: 'Polityka prywatności',
    intro: 'Ta polityka wyjaśnia, jakie dane przetwarza serwis Kompas filozoficzny, w jakim celu i na jakiej podstawie oraz jakie prawa Ci przysługują. Serwis działa bez kont, bez plików cookie i bez analityki: Twoje odpowiedzi zostają w Twojej przeglądarce.',
    sections: [
      { h: '1. Postanowienia ogólne', body: [
        'Polityka dotyczy serwisu internetowego „Kompas filozoficzny” („Philosophy Compass”, dalej: Serwis) we wszystkich wersjach językowych. Realizuje obowiązki informacyjne z art. 13 rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) oraz z art. 399 ust. 1 ustawy z dnia 12 lipca 2024 r. Prawo komunikacji elektronicznej (PKE).',
        'Serwis ma charakter informacyjno-edukacyjny i nie jest skierowany do dzieci.',
        'Połączenie z Serwisem jest szyfrowane (HTTPS). Administrator stosuje środki techniczne i organizacyjne odpowiednie do ryzyka (art. 32 RODO), w szczególności minimalizację danych: Serwis nie prowadzi bazy danych użytkowników.',
      ] },
      { h: '2. Administrator', body: [
        `Administratorem danych jest Mateusz Muszarski, osoba fizyczna (Polska), e-mail: [${CONTACT}](mailto:${CONTACT}). We wszystkich sprawach dotyczących danych osobowych można pisać na ten adres.`,
        'Administrator nie wyznaczył inspektora ochrony danych, ponieważ nie ma takiego obowiązku (art. 37 ust. 1 RODO).',
      ] },
      { h: '3. Jakie dane, w jakim celu i na jakiej podstawie', body: [
        [
          'Udostępnianie i zabezpieczenie Serwisu: adres IP, data i godzina, adres podstrony, odnośnik źródłowy, typ przeglądarki (logi serwera). Podstawa: prawnie uzasadniony interes administratora, czyli bezpieczne i stabilne działanie Serwisu (art. 6 ust. 1 lit. f RODO). Okres przechowywania: zgodnie z zasadami przechowywania logów przyjętymi przez dostawcę hostingu, zwykle nie dłużej niż kilka dni.',
          'Działanie quizu: odpowiedzi, historia wyników, wybrany motyw i język. Te dane zapisywane są wyłącznie w pamięci Twojej przeglądarki (localStorage) i nie są wysyłane do administratora. Podstawa zapisu w urządzeniu: art. 399 ust. 3 pkt 2 PKE (przechowywanie niezbędne do świadczenia usługi, której zażądano). Okres przechowywania: do czasu ich usunięcia przez Ciebie (patrz pkt 7).',
          'Korespondencja e-mail: dane z wiadomości. Podstawa: prawnie uzasadniony interes w udzieleniu odpowiedzi (art. 6 ust. 1 lit. f RODO). Okres przechowywania: do załatwienia sprawy, nie dłużej niż 12 miesięcy od ostatniej wiadomości.',
          'Ustalenie, dochodzenie lub obrona roszczeń: dane niezbędne w danej sprawie (art. 6 ust. 1 lit. f RODO), do upływu terminów przedawnienia.',
        ],
      ] },
      { h: '4. Hosting', body: [
        'Serwis jest hostowany przez Vercel Inc. (USA) w ramach globalnej sieci CDN. Vercel przetwarza dane jako podmiot przetwarzający na zlecenie administratora (art. 28 RODO), a w zakresie danych o korzystaniu z własnej usługi także jako odrębny administrator.',
        'Jeśli w teście odpowiesz, że istnieje osobowy Bóg, strona wyniku pokazuje podgląd siostrzanego serwisu Kompas denominacji (denoms.muszarski.com, ten sam administrator i ten sam hosting). Podgląd ładuje się w ramce z tamtego adresu, więc Twoja przeglądarka łączy się z nim tak jak z tą stroną; ramka jest odizolowana: nie ma dostępu do plików cookie ani pamięci przeglądarki, a Twoje odpowiedzi nie są do niej przekazywane.',
      ] },
      { h: '5. Przekazywanie danych poza EOG', body: [
        'Przekazanie danych do Vercel Inc. opiera się na decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony w ramach EU-US Data Privacy Framework (decyzja wykonawcza (UE) 2023/1795, art. 45 RODO).',
      ] },
      { h: '6. Pliki cookie i pamięć przeglądarki', body: [
        'Serwis nie używa plików cookie, narzędzi analitycznych, pikseli śledzących ani zewnętrznych czcionek (czcionki są serwowane z naszego serwera). Korzysta wyłącznie z pamięci localStorage Twojej przeglądarki, której zawartość nie jest automatycznie wysyłana do serwera:',
        [
          'pc:progress:v1 - postęp w trwającym quizie',
          'pc:history:v1 - ostatnie wyniki (do 10)',
          'pc:theme, pc:lang - motyw i język',
          'pc:denoms-note:v1 - że zamknięto kartę o Kompasie denominacji',
        ],
        'Link do wyniku zawiera Twoje odpowiedzi w zakodowanej części adresu po znaku #. Ta część nie jest wysyłana do serwera, ale każdy, komu przekażesz link, zobaczy Twoje odpowiedzi.',
      ] },
      { h: '7. Usunięcie danych z urządzenia', body: [
        '[[controls]]',
        'Możesz też usunąć dane strony w ustawieniach przeglądarki.',
      ] },
      { h: '8. Twoje prawa', body: [
        'Przysługuje Ci prawo dostępu do danych (art. 15 RODO), ich sprostowania (art. 16), usunięcia (art. 17), ograniczenia przetwarzania (art. 18), przenoszenia (art. 20) oraz sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 21).',
        'Odpowiadamy bez zbędnej zwłoki, nie później niż w ciągu miesiąca (z możliwością przedłużenia o dwa miesiące, art. 12 ust. 3 RODO). Ponieważ administrator nie przechowuje treści quizu, w wielu przypadkach nie jest w stanie Cię zidentyfikować (art. 11 ust. 2 RODO); dane w Twojej przeglądarce kontrolujesz bezpośrednio (pkt 7).',
      ] },
      { h: '9. Skarga do organu nadzorczego', body: [
        'Masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stanisława Moniuszki 1A, 00-014 Warszawa ([uodo.gov.pl](https://uodo.gov.pl)), albo do organu nadzorczego w państwie Twojego zwykłego pobytu, miejsca pracy lub miejsca domniemanego naruszenia (art. 77 RODO).',
      ] },
      { h: '10. Dobrowolność', body: [
        'Korzystanie z Serwisu jest dobrowolne.',
      ] },
      { h: '11. Zmiany polityki i wersje językowe', body: [
        'Każda zmiana otrzymuje nowy numer wersji i datę widoczne na górze strony. Wersja polska jest wersją oryginalną i ma pierwszeństwo przed tłumaczeniem.',
      ] },
    ],
  },
  en: {
    title: 'Privacy Policy',
    intro: 'This policy explains what data Philosophy Compass processes, why, on what legal basis, and what your rights are. The site has no accounts, no cookies and no analytics: your answers stay in your browser.',
    sections: [
      { h: '1. General provisions', body: [
        'This policy covers the website "Philosophy Compass" ("Kompas filozoficzny", the Website) in all language versions. It fulfils the information duties under Art. 13 of Regulation (EU) 2016/679 (GDPR) and Art. 399(1) of the Polish Electronic Communications Law of 12 July 2024 (PKE).',
        'The Website is informational and educational and is not directed at children.',
        'Connections are encrypted (HTTPS). The controller applies technical and organisational measures appropriate to the risk (Art. 32 GDPR), in particular data minimisation: the Website keeps no user database.',
      ] },
      { h: '2. Controller', body: [
        `The controller is Mateusz Muszarski, a natural person (Poland), e-mail: [${CONTACT}](mailto:${CONTACT}). Write to this address about anything concerning your personal data.`,
        'No data protection officer has been appointed, as none is required (Art. 37(1) GDPR).',
      ] },
      { h: '3. What data, for what purpose, on what basis', body: [
        [
          'Delivering and securing the Website: IP address, date and time, requested page, referrer, browser type (server logs). Basis: the controller’s legitimate interest in a secure and stable service (Art. 6(1)(f) GDPR). Retention: per the hosting provider’s log retention, usually no more than a few days.',
          'Running the quiz: answers, result history, chosen theme and language. These are stored only in your browser’s storage (localStorage) and are not sent to the controller. Basis for storing on your device: Art. 399(3)(2) PKE (storage strictly necessary for a service you requested). Retention: until you delete them (see section 7).',
          'E-mail correspondence: data in your message. Basis: legitimate interest in replying (Art. 6(1)(f) GDPR). Retention: until the matter is handled, no longer than 12 months after the last message.',
          'Establishing, exercising or defending legal claims: data needed in the specific case (Art. 6(1)(f) GDPR), until limitation periods expire.',
        ],
      ] },
      { h: '4. Hosting', body: [
        'The Website is hosted by Vercel Inc. (USA) on its global CDN. Vercel processes data as a processor on the controller’s behalf (Art. 28 GDPR) and, for data about the use of its own service, as an independent controller.',
        'If you answer that a personal God exists, the results page shows a preview of the sister site Denomination Compass (denoms.muszarski.com, same controller, same host). The preview loads in a frame from that address, so your browser connects to it as it does to this site; the frame is isolated: it cannot use cookies or browser storage, and your answers are not passed to it.',
      ] },
      { h: '5. Transfers outside the EEA', body: [
        'Transfers to Vercel Inc. rely on the European Commission’s adequacy decision for the EU-US Data Privacy Framework (Implementing Decision (EU) 2023/1795, Art. 45 GDPR).',
      ] },
      { h: '6. Cookies and browser storage', body: [
        'The Website uses no cookies, analytics, tracking pixels or third-party fonts (fonts are served from our own server). It only uses your browser’s localStorage, whose content is not sent to the server automatically:',
        [
          'pc:progress:v1 - progress in a quiz you are taking',
          'pc:history:v1 - recent results (up to 10)',
          'pc:theme, pc:lang - theme and language',
          'pc:denoms-note:v1 - that you closed the Denomination Compass card',
        ],
        'A results link contains your answers in the encoded part of the address after #. That part is never sent to the server, but anyone you give the link to can see your answers.',
      ] },
      { h: '7. Deleting data from your device', body: [
        '[[controls]]',
        'You can also clear this site’s data in your browser settings.',
      ] },
      { h: '8. Your rights', body: [
        'You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), portability (Art. 20) and to object to processing based on legitimate interest (Art. 21).',
        'We reply without undue delay and within one month (extendable by two months, Art. 12(3) GDPR). Because the controller stores no quiz content, in many cases it cannot identify you (Art. 11(2) GDPR); you control the data in your browser directly (section 7).',
      ] },
      { h: '9. Complaint to a supervisory authority', body: [
        'You may lodge a complaint with the President of the Personal Data Protection Office (Prezes Urzędu Ochrony Danych Osobowych), ul. Stanisława Moniuszki 1A, 00-014 Warsaw, Poland ([uodo.gov.pl](https://uodo.gov.pl)), or with the authority of your habitual residence, place of work or place of the alleged infringement (Art. 77 GDPR).',
      ] },
      { h: '10. Voluntary use', body: [
        'Using the Website is voluntary.',
      ] },
      { h: '11. Changes and language versions', body: [
        'Every change gets a new version number and date shown at the top of this page. The Polish version is the original and prevails over this translation.',
      ] },
    ],
  },
};

export const terms: Record<'en' | 'pl', LegalDoc> = {
  pl: {
    title: 'Regulamin',
    intro: 'Zasady korzystania z serwisu Kompas filozoficzny. Korzystając z Serwisu, akceptujesz ten regulamin.',
    sections: [
      { h: '1. Usługodawca', body: [
        `Serwis „Kompas filozoficzny” („Philosophy Compass”) prowadzi Mateusz Muszarski, osoba fizyczna (Polska), e-mail: [${CONTACT}](mailto:${CONTACT}). Niniejszy dokument jest regulaminem świadczenia usług drogą elektroniczną w rozumieniu ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.`,
      ] },
      { h: '2. Usługi i wymagania techniczne', body: [
        'Serwis udostępnia bezpłatnie: quiz porównujący poglądy z poglądami wielkich filozofów, profile filozofów, objaśnienia pytań, szkół myślenia, eksperymentów myślowych i pojęć oraz zestawienie wyników ankiety PhilPapers. Do korzystania z quizu potrzebna jest aktualna przeglądarka z włączonym JavaScriptem i pamięcią localStorage. Nie trzeba zakładać konta.',
        'Zabronione jest automatyczne masowe pobieranie treści w sposób zakłócający pracę Serwisu oraz inne działania zakłócające jego pracę.',
      ] },
      { h: '3. Charakter treści', body: [
        'Treści mają charakter informacyjny i edukacyjny. Opisy poglądów są uproszczonymi streszczeniami, opracowanymi na podstawie dzieł filozofów i rzetelnych opracowań (m.in. Stanford Encyclopedia of Philosophy), z podaniem źródeł. Przypisanie filozofom odpowiedzi na pytania quizu jest interpretacją; tam, gdzie jest sporna lub wywnioskowana, Serwis to zaznacza.',
        'Wynik quizu jest przybliżeniem, a nie oceną czyichkolwiek przekonań. Serwis nie stanowi porady psychologicznej, prawnej ani religijnej.',
      ] },
      { h: '4. Odpowiedzialność', body: [
        'Usługodawca dokłada starań, aby treści były poprawne i aktualne, ale nie gwarantuje ich kompletności ani nieprzerwanej dostępności Serwisu. W najszerszym zakresie dozwolonym przez prawo usługodawca nie odpowiada za decyzje podjęte na podstawie treści Serwisu. Nie wyłącza to odpowiedzialności za szkodę wyrządzoną umyślnie (art. 473 § 2 Kodeksu cywilnego) ani uprawnień przysługujących konsumentom na mocy bezwzględnie obowiązujących przepisów.',
      ] },
      { h: '5. Prawa autorskie', body: [
        'Teksty, układ i grafiki Serwisu są chronione prawem autorskim, a prawa do nich przysługują usługodawcy, o ile nie wskazano inaczej. Cytaty z dzieł filozofów i ich przekładów są przytaczane w granicach prawa cytatu, z podaniem źródła i tłumacza. Dane ankiety PhilPapers 2020 pochodzą z publikacji Davida Bourgeta i Davida Chalmersa. Krótkie cytaty z Serwisu z podaniem źródła są dozwolone w granicach prawa cytatu.',
      ] },
      { h: '6. Reklamacje', body: [
        `Reklamacje i zgłoszenia błędów (także merytorycznych) można kierować na adres [${CONTACT}](mailto:${CONTACT}). Odpowiadamy w ciągu 14 dni.`,
      ] },
      { h: '7. Prawo właściwe i zmiany', body: [
        'Regulamin podlega prawu polskiemu. Konsument zachowuje ochronę przyznaną mu przez bezwzględnie obowiązujące przepisy państwa swojego zwykłego pobytu. Spory rozstrzygają sądy właściwe według przepisów ogólnych; konsument może też skorzystać z pozasądowych sposobów rozwiązywania sporów.',
        'Usługodawca może zmienić regulamin z ważnych przyczyn (np. zmiany przepisów lub funkcji Serwisu); nowa wersja obowiązuje od daty podanej na górze strony. Wersja polska ma pierwszeństwo przed tłumaczeniem.',
      ] },
    ],
  },
  en: {
    title: 'Terms of Use',
    intro: 'The rules for using Philosophy Compass. By using the Website you accept these terms.',
    sections: [
      { h: '1. Provider', body: [
        `"Philosophy Compass" ("Kompas filozoficzny") is run by Mateusz Muszarski, a natural person (Poland), e-mail: [${CONTACT}](mailto:${CONTACT}). These terms are the terms of electronic services under the Polish Act of 18 July 2002 on providing services by electronic means.`,
      ] },
      { h: '2. Services and technical requirements', body: [
        'The Website offers, free of charge: a quiz comparing your views with those of great philosophers, philosopher profiles, explanations of questions, schools of thought, thought experiments and terms, and a summary of the PhilPapers Survey results. The quiz needs an up-to-date browser with JavaScript and localStorage enabled. No account is needed.',
        'You may not scrape the Website in a way that disrupts it, or otherwise disrupt its operation.',
      ] },
      { h: '3. Nature of the content', body: [
        'The content is informational and educational. Descriptions of views are simplified summaries based on the philosophers’ own works and reliable reference works (including the Stanford Encyclopedia of Philosophy), with sources given. Assigning quiz answers to philosophers is an interpretation; where it is disputed or inferred, the Website says so.',
        'The quiz result is an approximation, not a judgement of anyone’s beliefs. The Website is not psychological, legal or religious advice.',
      ] },
      { h: '4. Liability', body: [
        'The provider strives to keep the content accurate and current but does not guarantee its completeness or uninterrupted availability. To the fullest extent permitted by law, the provider is not liable for decisions made on the basis of the Website’s content. This does not exclude liability for intentional damage (Art. 473 §2 of the Polish Civil Code) or any mandatory consumer rights.',
      ] },
      { h: '5. Copyright', body: [
        'The texts, layout and graphics of the Website are protected by copyright and belong to the provider unless stated otherwise. Quotations from philosophers and their translations are used within quotation rights, with source and translator named. PhilPapers Survey 2020 data come from the publication by David Bourget and David Chalmers. Short quotations from the Website with attribution are permitted within the limits of quotation rights.',
      ] },
      { h: '6. Complaints', body: [
        `Complaints and error reports (including factual corrections) can be sent to [${CONTACT}](mailto:${CONTACT}). We reply within 14 days.`,
      ] },
      { h: '7. Governing law and changes', body: [
        'These terms are governed by Polish law. Consumers keep the protection of the mandatory laws of their country of habitual residence. Disputes are resolved by the courts competent under general rules; consumers may also use out-of-court dispute resolution.',
        'The provider may change these terms for valid reasons (e.g. changes in law or in the Website’s features); the new version applies from the date shown at the top. The Polish version prevails over this translation.',
      ] },
    ],
  },
};
