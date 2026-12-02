# React-opas: part1

Tämä opas selittää Reactin perusideat `part1`-projektin esimerkkien avulla. Projekti on JavaScriptillä tehty React-sovellus, jonka kehityspalvelimena ja bundlerina toimii Vite.

## 1. React ja Vite eri tehtävissä

- **React** auttaa rakentamaan käyttöliittymän pienistä, uudelleenkäytettävistä komponenteista.
- **Vite** käynnistää kehityspalvelimen, käsittelee JSX:n selaimelle sopivaksi JavaScriptiksi ja kokoaa sovelluksen julkaistavaksi.
- Selain suorittaa lopulta JavaScriptiä, HTML:ää ja CSS:ää. JSX on JavaScriptiin kirjoitettavaa HTML:n kaltaista syntaksia, jonka Vite muuntaa.

Käynnistä sovellus projektikansiosta:

```sh
npm install
npm run dev
```

Muita hyödyllisiä komentoja:

```sh
npm run lint
npm run build
npm run preview
```

`lint` tarkistaa koodia, `build` tuottaa julkaistavan version ja `preview` näyttää muodostetun tuotantoversion paikallisesti.

## 2. Miten sovellus käynnistyy

Sovelluksen käynnistys kulkee näin:

1. [index.html](./index.html) sisältää `<div id="root"></div>`-elementin.
2. Se lataa [src/main.jsx](./src/main.jsx)-tiedoston.
3. `createRoot(...).render(<App />)` liittää Reactin `root`-elementtiin ja näyttää `App`-komponentin.
4. [src/App.jsx](./src/App.jsx) kokoaa sovelluksen muut komponentit.

`main.jsx` on React-sovelluksen aloituspiste. `index.html` antaa Reactille tyhjän juurielementin; Reactin komponentit muodostavat sen sisällön.

## 3. Komponentit ja JSX

React-komponentti on tavallinen JavaScript-funktio, joka palauttaa käyttöliittymän osan. Komponentin nimi kirjoitetaan isolla alkukirjaimella:

```jsx
function Hello({ etunimi, sukunimi }) {
  return <h1>Hello {etunimi} {sukunimi}!</h1>
}
```

Komponenttia käytetään JSX:ssä HTML-elementin näköisesti:

```jsx
<Hello etunimi="Pekka" sukunimi="Pouta" />
```

JSX:n perusasioita:

- JavaScript-arvo lisätään aaltosulkeilla: `{etunimi}`.
- JSX:ssä CSS-luokan attribuutti on `className`, ei `class`.
- `<label>`-elementin `for`-attribuutti on JSX:ssä `htmlFor`.
- Komponentti palauttaa yhden juurielementin. Useita vierekkäisiä elementtejä voi ympäröidä esimerkiksi tyhjällä fragmentilla `<>...</>`.

`App` kokoaa käyttöliittymän alikomponenteista:

```jsx
<>
  <Hello etunimi={etuNimi} sukunimi={sukuNimi} />
  <Counter />
  <Notes notes={notes} />
  <Footer />
</>
```

Tällä tavalla sovellus jaetaan osiin, joita voi lukea, kehittää ja testata erikseen.

## 4. Props: tietoa komponentilta toiselle

**Propsit** ovat komponentille annettavia syötteitä. `App` antaa muistiinpanot `Notes`-komponentille:

```jsx
<Notes notes={notes} />
```

`Notes` vastaanottaa ne `props`-olion kautta:

```jsx
export const Notes = (props) => {
  const [notes, setNotes] = useState(props.notes)
}
```

Komponentti voi ottaa yksittäiset propsit myös suoraan parametrina:

```jsx
const Note = ({ note }) => <li>{note.content}</li>
```

Propsit kulkevat yleensä ylhäältä alas: ylempi komponentti antaa tietoa alemmalle. Props-arvoja ei pidä muuttaa komponentin sisällä; paikallisesti muuttuva tieto kuuluu yleensä tilaan.

Tätä kutsutaan yksisuuntaiseksi tiedonkuluksi. Tieto kulkee komponenttipuussa omistavalta komponentilta alikomponenteille, ei automaattisesti molempiin suuntiin. Tämä tekee sovelluksesta ennakoitavamman: kun näkymässä näkyy väärä arvo, voit seurata, mistä tieto tulee.

Yksisuuntaisuus ei estä vuorovaikutusta. Käyttäjä toimii tavallisesti näin:

1. Käyttäjä tekee jotakin, esimerkiksi kirjoittaa kenttään tai painaa painiketta.
2. Tapahtumankäsittelijä reagoi tapahtumaan.
3. Tapahtumankäsittelijä pyytää tilan omistavaa komponenttia päivittämään tietoa.
4. React renderöi komponentin uudelleen ja välittää uuden tiedon alikomponenteille.
5. Näkymä päivittyy uuden tilan mukaiseksi.

Jos tapahtuma tapahtuu alikomponentissa mutta tieto kuuluu ylemmälle komponentille, ylempi komponentti voi antaa alikomponentille toiminnon propseina. Alikomponentti kutsuu toimintoa tapahtuman yhteydessä; näin muutos kulkee hallitusti takaisin tiedon omistajalle, vaikka itse tieto kulkee edelleen alaspäin.

## 5. State: käyttöliittymän muuttuva tila

Tila on komponentin muistissa säilyvää muuttuvaa tietoa. Sitä voi havainnollistaa **tilamuuttujina**: jokainen tilamuuttuja kuvaa jotakin käyttöliittymän kannalta olennaista asiaa, kuten muistiinpanolistaa, lomakekentän arvoa tai ilmoitusviestiä. Esimerkiksi Notes-komponentissa `notes` ja `alertMessage` ovat eri tilamuuttujia, koska ne kuvaavat eri asioita ja voivat muuttua toisistaan riippumatta.

Reactin `useState` luo tilamuuttujan ja siihen liittyvän päivitystoiminnon:

```jsx
const [notes, setNotes] = useState(props.notes)
```

- `notes` on tämän renderöinnin nykyinen arvo.
- `setNotes` pyytää Reactia päivittämään arvon ja renderöimään komponentin uudelleen.
- `useState(props.notes)` käyttää propseista saatua arvoa alkuarvona. Se ei automaattisesti seuraa myöhempiä `props.notes`-muutoksia.

Tilamuuttujaa ei päivitetä sijoittamalla sille uusi arvo suoraan. Sen sijaan käytetään Reactin tarjoamaa päivitystoimintoa. Päivitys kertoo Reactille, että komponentin näkymä saattaa muuttua. Tavallinen JavaScript-muuttuja ei ole tilamuuttuja: sen arvon vaihtuminen ei itsessään säily renderöintien yli eikä käske Reactia päivittämään näkymää.

Muistiinpano lisätään luomalla uusi taulukko:

```jsx
setNotes(notes.concat(noteObject))
```

React-tilaa päivittäessä tilamuuttujaa ei muuteta suoraan esimerkiksi `notes.push(...)`-kutsulla. Uuden taulukon luominen tekee muutoksen Reactille selkeästi havaittavaksi.

Jokainen tilapäivitys käynnistää kyseisen komponentin uuden renderöinnin. Renderöinti tarkoittaa, että React laskee komponentin palauttaman käyttöliittymän uudelleen; se ei tarkoita, että koko sivu piirrettäisiin aina kokonaan uudestaan.

Vuorovaikutuksen voi siis ajatella tilamuuttujan muutoksena ja siitä seuraavana näkymän päivityksenä. Esimerkiksi muistiinpanon lisääminen muuttaa `notes`-tilamuuttujaa. Kaksoiskappaleen havaitseminen taas muuttaa `alertMessage`-tilamuuttujaa, jolloin ilmoitus tulee näkyviin. Käyttäjän toiminta käynnistää muutoksen, mutta Reactin näkymä muodostetaan aina nykyisestä tilasta ja komponenteille annetuista propseista.

## 6. Taulukot ja listat

`Notes` muodostaa listan taulukon `map`-metodilla:

```jsx
<ol>
  {notes.map(note =>
    <Note key={note.id} note={note} />
  )}
</ol>
```

- `map` käsittelee jokaisen taulukon alkion ja palauttaa sitä vastaavan React-elementin.
- `key` on vakaa tunniste, jonka avulla React erottaa listan alkiot toisistaan muutosten yhteydessä. Avaimen tulee olla sisarusten kesken yksilöllinen.
- `<ol>` näyttää järjestetyn listan numerot ja `<ul>` järjestämättömän listan merkit, ellei CSS muuta niiden listatyyliä.

`Note` näyttää yhden muistiinpanon sisällön. Tällainen yhden alkion komponentti on hyödyllinen, kun sisältöä halutaan myöhemmin laajentaa (esimerkiksi tärkeystiedolla tai poistopainikkeella).

## 7. Lomaketapahtumat ja uuden muistiinpanon lisääminen

Lomake käsittelee lähetyksen `onSubmit`-tapahtumalla. `preventDefault()` estää selaimen oletustoiminnon, joka muuten lataisi sivun uudelleen:

```jsx
const addNote = (event) => {
  event.preventDefault()
  const newNote = new FormData(event.currentTarget).get('content')
}
```

Syötekentällä on `name="content"`, joten `FormData` löytää sen nimellä `content`. `event.currentTarget` viittaa siihen elementtiin, johon käsittelijä on kiinnitetty — tässä lomakkeeseen.

Projektin kenttä on **hallitsematon**: selain säilyttää kirjoitetun arvon kentässä, eikä Reactin tilaa päivitetä jokaisella kirjaimella. Arvo luetaan vasta lomaketta lähetettäessä. Onnistuneen lisäyksen jälkeen `event.currentTarget.reset()` tyhjentää kentän.

Toinen vaihtoehto on hallittu kenttä, jonka arvo säilytetään Reactin tilassa:

```jsx
const [newNote, setNewNote] = useState('')

<input
  value={newNote}
  onChange={event => setNewNote(event.target.value)}
/>
```

Hallittu kenttä on hyödyllinen, kun käyttöliittymän pitää reagoida kirjoittamiseen heti, esimerkiksi reaaliaikaisessa validoinnissa. Pelkkää lähettämistä varten hallitsematon kenttä ja `FormData` ovat yksinkertaisia.

## 8. Kaksoiskappaleiden tarkistus ja dialogi

Ennen lisäystä `Notes` tarkistaa, löytyykö sama sisältö jo listasta:

```jsx
if (notes.some(note => note.content === newNote)) {
  setAlertMessage('Tämä muistiinpano on jo listassa.')
  return
}
```

`some` palauttaa `true`, jos vähintään yksi alkio täyttää ehdon. Vertailu on tarkka ja kirjainkoon huomioiva: esimerkiksi `React` ja `react` lasketaan eri sisällöiksi.

Ilmoitus näytetään ehdollisesti, kun `alertMessage` ei ole tyhjä. `Alert`-komponentissa käytetään HTML:n `<dialog open>`-elementtiä. `open` näyttää dialogin ei-modaalisena: muu sivu jää käytettäväksi. Suljettava lomake (`<form method="dialog">`) sulkee dialogin, ja `onClose` tyhjentää ilmoitustilan.

## 9. Komponenttien väliset moduulit

JavaScript-moduuli voi tuoda ja viedä komponentteja tai arvoja:

```jsx
import Counter from './Counter.jsx'
export { Hello }
export default function App() { /* ... */ }
```

- `export default` merkitsee moduulin oletusviennin; sen voi tuoda millä tahansa nimellä.
- Nimetyssä viennissä (`export { Hello }`) tuonnissa käytetään aaltosulkeita.

Projektin `Notes.jsx` tuo tällä hetkellä `globaalimuuttuja`-arvon `App.jsx`-tiedostosta, samalla kun `App.jsx` tuo `Notes`-komponentin. Tämä muodostaa moduulien välisen kehän. Esimerkki toimii, mutta parempi rakenne on siirtää jaettu arvo omaan moduuliin tai välittää tarvittava tieto propseina.

## 10. CSS ja mobiili ensin

`main.jsx` tuo [src/index.css](./src/index.css)-tiedoston ja `App.jsx` tuo [src/App.css](./src/App.css)-tiedoston.

Tyylit on järjestetty mobile-first-periaatteella:

- Perustyylit kuvaavat kapeaa näyttöä.
- `@media (min-width: 1025px)` lisää leveämmän näytön asettelun.
- `@media (prefers-color-scheme: dark)` vaihtaa värejä, jos käyttäjä on valinnut laitteellaan tumman teeman.

Esimerkiksi `#next-steps` on pienellä näytöllä pystysuuntainen ja leveällä näytöllä vaakasuuntainen.

## 11. Ajastin ja sivuvaikutukset

[src/Counter.jsx](./src/Counter.jsx) näyttää `useState`-tilan päivittymisen. Nykyisessä esimerkissä `setTimeout` käynnistetään komponentin rungossa. Koska komponentin runko suoritetaan jokaisella renderöinnillä, uusi ajastus käynnistyy aina uudestaan.

Ajastimet ja muut renderöinnin ulkopuoliset sivuvaikutukset kuuluvat tavallisesti `useEffect`-hookiin. Esimerkiksi:

```jsx
import { useEffect, useState } from 'react'

const Counter = () => {
  const [counter, setCounter] = useState(0)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setCounter(current => current + 1)
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  return <div>Laskuri: {counter}</div>
}
```

Tyhjällä riippuvuuslistalla `[]` vaikutus käynnistyy komponentin kiinnittyessä. Siivousfunktio pysäyttää ajastimen, kun komponentti poistuu.

## 12. Harjoittele

Kokeile muuttaa sovellusta ja tarkkaile, miten komponentit, propsit ja tila toimivat:

1. Lisää `Note`-komponenttiin muistiinpanon `important`-arvo.
2. Lisää tärkeille muistiinpanoille eri CSS-luokka.
3. Muuta kaksoiskappalevertailu kirjainkoosta riippumattomaksi.
4. Lisää muistiinpanolle poistopainike ja päivitä lista `filter`-metodilla.
5. Siirrä `notes`-alkutiedot omaan moduuliin.
6. Kokeile hallittua lomakekenttää ja vertaa sitä `FormData`-ratkaisuun.

## Projektin tiedostot

| Tiedosto | Tarkoitus |
| --- | --- |
| [index.html](./index.html) | HTML-runko ja Reactin juurielementti |
| [src/main.jsx](./src/main.jsx) | Reactin käynnistys |
| [src/App.jsx](./src/App.jsx) | Sovelluksen pääkomponentti ja datan alustus |
| [src/Notes.jsx](./src/Notes.jsx) | Muistiinpanolista, lomake ja kaksoiskappaleiden ilmoitus |
| [src/Counter.jsx](./src/Counter.jsx) | Tilan ja ajastimen esimerkki |
| [src/index.css](./src/index.css) | Globaalit ja responsiiviset tyylit |
| [src/App.css](./src/App.css) | Sovelluksen osien tyylit |
