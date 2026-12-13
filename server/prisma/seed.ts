import { prisma } from "../lib/prisma";

const rodut = [
  {
    "nimi": "labradorinnoutaja",
    "koko": "suuri",
    "roturyhma": "noutajat",
    "energisyys": 4,
    "koulutettavuus": 5,
    "turkinhoito": 2,
    "lapsiystavallisyys": 5,
    "kuvaus": "Ystävällinen ja helposti koulutettava koira, joka sopii aktiivisille perheille.",
    "kuva": "labbis.jpg"
  },
  {
    "nimi": "bordercollie",
    "koko": "keskikokoinen",
    "roturyhma": "paimenkoirat",
    "energisyys": 5,
    "koulutettavuus": 5,
    "turkinhoito": 3,
    "lapsiystavallisyys": 4,
    "kuvaus": "Erittäin älykäs ja energinen rotu, joka tarvitsee paljon liikuntaa ja aktivointia.",
    "kuva": "bortsu.jpg"
  },
  {
    "nimi": "kultainennoutaja",
    "koko": "suuri",
    "roturyhma": "noutajat",
    "energisyys": 4,
    "koulutettavuus": 5,
    "turkinhoito": 3,
    "lapsiystavallisyys": 5,
    "kuvaus": "Lempeä ja seurallinen rotu, joka viihtyy perheen parissa.",
    "kuva": "kultsi.jpg"
  },
  {
    "nimi": "villakoira",
    "koko": "keskikokoinen",
    "roturyhma": "seurakoirat",
    "energisyys": 3,
    "koulutettavuus": 5,
    "turkinhoito": 5,
    "lapsiystavallisyys": 4,
    "kuvaus": "Älykäs ja vähäkarvainen rotu, jonka turkki vaatii säännöllistä hoitoa.",
    "kuva": "villakoira.jpg"
  },
  {
    "nimi": "suomenlapinkoira",
    "koko": "keskikokoinen",
    "roturyhma": "pystykorvat",
    "energisyys": 3,
    "koulutettavuus": 4,
    "turkinhoito": 4,
    "lapsiystavallisyys": 5,
    "kuvaus": "Ystävällinen suomalainen rotu, joka sopii hyvin perhekoiraksi.",
    "kuva": "lapinkoira.jpg"
  },
  {
    "nimi": "jackrussellinterrieri",
    "koko": "pieni",
    "roturyhma": "terrierit",
    "energisyys": 5,
    "koulutettavuus": 3,
    "turkinhoito": 2,
    "lapsiystavallisyys": 3,
    "kuvaus": "Pieni mutta erittäin energinen koira, joka rakastaa toimintaa.",
    "kuva": "russeli.jpg"
  },
  {
    "nimi": "berninpaimenkoira",
    "koko": "jättikokoinen",
    "roturyhma": "paimenkoirat",
    "energisyys": 2,
    "koulutettavuus": 4,
    "turkinhoito": 4,
    "lapsiystavallisyys": 5,
    "kuvaus": "Rauhallinen ja ystävällinen suuri koira, joka kiintyy vahvasti perheeseensä.",
    "kuva": "berni.jpg"
  },
  {
    "nimi": "siperianhusky",
    "koko": "keskikokoinen",
    "roturyhma": "pohjoiset rekikoirat",
    "energisyys": 5,
    "koulutettavuus": 3,
    "turkinhoito": 3,
    "lapsiystavallisyys": 4,
    "kuvaus": "Kestävä ja aktiivinen koira, joka tarvitsee runsaasti liikuntaa.",
    "kuva": "husky.jpg"
  }
]

const kayttajat = [
  {
    "tunnus": "testi",
    "salasana": "c1aca8a2b9c221252828f7efa7f6a04446d65ea32c3de5868a4c4629f0c66e5a"
  },
  {
    "tunnus": "admin",
    "salasana": "0a16f33c53caaff4b273380d5cfe08c6c482899f7a01dc91b8e749e38af7e9ed",
    "rooli": "admin"
  }
]

const main = async () => {
    await prisma.suosikki.deleteMany({})
    await prisma.rotu.deleteMany();
    await prisma.rotu.createMany({data: rodut});
    console.log(`Tietokantaan lisättiin ${rodut.length} koirarotua.`)
    await prisma.kayttaja.deleteMany();
    await prisma.kayttaja.createMany({data: kayttajat});
    console.log(`Tietokantaan lisättiin ${kayttajat.length} uutta käyttäjää.`)
}
    
main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
      console.error(e);
      await prisma.$disconnect();
      process.exit(1);
    });