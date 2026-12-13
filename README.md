# sovellusohjelmointi2-harjoitustyo
Sovellusohjelmointi II kurssin soveltava harjoitustyö, Kaakkois-Suomen ammattikorkeakoulu

Sovellus on yksinkertainen koirarotujen selaamiseen ja hallintaan tarkoitettu sovellus, joka sisältää seuraavat
toiminnallisuudet:
- Rotujen selaaminen ja yksittäisten rotujen tietojen tarkastelu
- Rotujen hakeminen ja suodattaminen hakukriteereillä
- Kirjautuminen palveluun
- Rotujen lisääminen suosikkeihin ja poistaminen suosikeista
- Rotutietojen lisääminen, muokkaaminen ja poistaminen admin-käyttäjänä

Projekti koostuu asiakassovelluksesta, sekä palvelinsovelluksesta, jotka ovat erillisiä Node-projekteja. 
Palvelinsovellus löytyy kansiosta server, ja se käynnistetään porttiin 3103. Asiakassovellus löytyy kansiosta client, ja se käynnistetään porttiin 3000. Tallensin versionhallintaan poikkeuksellisesti kansion .env, josta opettaja voi tarkistaa
sovelluksen ajamiseen tarvittavat ympäristömuuttujat. Sovellukset käynnistetään ajamalla kunkin projektin juuressa komento
npm run dev.

Sovellus käyttää SQLite-tietokantaa, johon muodostetaan yhteys Prisma Clientin avulla. Palvelinsovelluksen juuressa on kansio
prisma, joka sisältää seed-tiedoston, jolla tietokanta alustetaan. Tietokanta alustetaan komennolla npx prisma db seed.
Migraatio on ajettu tietokantaan valmiiksi.

Asiakassovellus on toteutettu hyödyntäen Material MUI -kirjastoa.

Sovellus sisältää kirjautumislomakkeen. Sovelluksen käyttäjänhallinta sisältää roolin tarkastuksen, ja sovelluksessa
mahdollisia rooleja ovat kayttaja tai admin. Admin-käyttäjällä on käytettävissä erilaisia
toimintoja kuin tavallisella käyttäjällä. Käyttäjänhallintaa voi testata tunnuksilla:

Käyttäjä: testi
Salasana: KoiraHaukkuu

tai

Käyttäjä: admin
Salasana: KissanViikset

Kirjautunut käyttäjä voi selata ja hakea rotujen tietoja, sekä lisätä rotuja suosikkeihin. Kirjautunut admin-käyttäjä voi
muokata, poistaa tai lisätä rotujen tietoja sekä lisätä suosikkeja. Kirjautumaton käyttäjä voi selata ja hakea rotujen tietoja.

