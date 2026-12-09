# Yoga Blog (joga_mongoose)

Koolitöö: jooga blogi REST API, mis on tehtud Node.js, Expressi ja MongoDB abil. Andmetega suhtleb Mongoose ja andmebaasi struktuuri haldab migrate-mongo.

## Kasutatud tehnoloogiad

- Node.js
- Express 5
- Mongoose 9
- MongoDB
- migrate-mongo (migratsioonid)
- dotenv
- nodemon (arenduseks)

## Projekti struktuur

Kood on jagatud kihtideks, et iga osa teeks ainult oma tööd:

- routes: määrab URL-id ja seob need kontrolleritega
- controllers: võtab vastu päringu ja saadab vastuse
- services: sisaldab loogikat ja valideerimist, viskab vead
- repositories: ainsad kohad, kus päritakse andmebaasi
- models: Mongoose skeemid (Article, Author, Tag)
- middleware: ühine veahaldur
- utils: abifunktsioon mapToEntity, mis muudab \_id väljad id väljadeks
- migrations: kogumike ja indeksite loomine
- seeders: algandmed (autorid, artiklid, sildid ja nende seosed)

Failid app.js ja index.js ühendavad kõik kokku ning käivitavad serveri.

## Käivitamine

1. Paigalda sõltuvused:

```
npm install
```

2. Loo projekti juurkausta fail `.env`:

```
MONGO_URI=mongodb://localhost:27017/joga_mongoose
PORT=3012
```

PORT on vabatahtlik, vaikimisi kasutatakse 3012.

3. Loo kogumikud ja indeksid migratsioonidega:

```
npx migrate-mongo up
```

Mongoose on seadistatud nii, et ta ise kogumikke ega indekseid ei loo (autoCreate ja autoIndex on välja lülitatud), seega migratsioonid on vajalikud.

4. Lisa algandmed:

```
node seeders/index.js
```

Seemnete käivitamist võib korrata, sest need kasutavad upsert ja $setOnInsert loogikat ega tee duplikaate.

5. Käivita server:

```
npm start
```

Arenduseks sobib `npm run dev`, mis taaskäivitab serveri muudatuste korral.

## Päringud

Avalikud:

- GET / ja GET /articles: kõik artiklid
- GET /article/:slug: üks artikkel koos autori ja siltidega
- GET /authors: kõik autorid
- GET /author/:id: autor koos oma artiklitega
- GET /tags: kõik sildid
- GET /tag/:name: silt koos sellega seotud artiklitega

Admin:

- POST /admin/article/create: uue artikli lisamine
- GET /admin/article/edit/:id: artikli küsimine id järgi
- POST /admin/article/edit/:id: artikli muutmine
- POST /admin/article/delete/:id: artikli kustutamine

Artikli loomisel on kohustuslikud väljad name, slug, image, body ja author_id. Väli tags on vabatahtlik ja peab olema ObjectId väärtuste massiiv. Avaldamise kuupäev (published) pannakse loomisel automaatselt praegusele ajale.

## Vead

Kõik vead läbivad ühist veahaldurit. Vigane sisend annab 400, puuduv kirje 404, korduv väärtus (näiteks slug) 409 ja ootamatu viga 500.

## Märkused

See on õppetöö. Admin päringutel puudub autentimine, päris projektis tuleks need kaitsta.
