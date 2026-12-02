# React-opas

Tämä opas esittelee Reactin keskeiset käsitteet ja niiden yhteydet. Se sopii
yleiseksi johdatukseksi käyttöliittymien rakentamiseen eikä ole sidottu
yksittäiseen sovellukseen, tiedostorakenteeseen tai palvelinteknologiaan.

## 1. Reactin toimintaperiaate

React on JavaScript-kirjasto käyttöliittymien rakentamiseen. Ohjelmoija kuvaa,
mitä käyttöliittymän pitäisi näyttää nykyisten tietojen perusteella. React
huolehtii siitä, että selaimen näyttämä näkymä päivittyy, kun nämä tiedot
muuttuvat. Tätä lähestymistapaa kutsutaan deklaratiiviseksi.

Selain suorittaa JavaScriptiä ja näyttää HTML-rakenteen sekä CSS-tyylit. JSX on
JavaScriptissä käytettävä HTML:n kaltainen syntaksi, jonka kehitystyökalut
muuntavat selaimen suoritettavaksi. Esimerkiksi Vite voi toimia kehityspalvelimena
ja sovelluksen koontityökaluna; React itse ei määrää, mitä työkaluja projektissa
käytetään.

## 2. Komponentit ja JSX

Komponentti on itsenäinen käyttöliittymän osa, kuten otsake, lomake, valikko tai
yksittäinen listan alkio. Komponenteista voidaan rakentaa suurempia
kokonaisuuksia. Selkeästi rajatut vastuut helpottavat sovelluksen lukemista,
muokkaamista ja testaamista.

Komponentti palauttaa JSX:ää eli kuvauksen näytettävästä sisällöstä. JSX:ssä
voidaan yhdistää tavallista rakennetta, JavaScript-arvoja ja ehtoja. JSX:n
attribuuttien nimet eivät aina ole samoja kuin HTML:ssä, ja komponentin nimi
kirjoitetaan isolla alkukirjaimella, jotta se erottuu HTML-elementistä.

### JSX:n erot HTML-syntaksiin

- **Osa attribuuttien nimistä poikkeaa HTML:stä.** Esimerkiksi `class` on
  JSX:ssä `className` ja `for` on `htmlFor`. `aria-*`- ja `data-*`-attribuutit
  säilyttävät HTML-muotonsa.
- **Tapahtumien nimet ovat camelCase-muodossa**, ja arvoksi annetaan
  tapahtumankäsittelijäfunktion viite, esimerkiksi `onClick={handleClick}`.
- **JavaScript-lausekkeet merkitään aaltosulkeilla.** Aaltosulkeisiin voi
  kirjoittaa arvoja, muuttujia ja lausekkeita, mutta ei suoraan
  ohjausrakenteita, kuten `if`- tai `for`-lausetta. Ehtoihin voi käyttää
  ehdollisia lausekkeita ja listojen muodostamiseen `map`-metodia.
- **Elementit suljetaan aina.** Tyhjä elementti kirjoitetaan itseään sulkevana,
  ja vierekkäiset JSX-elementit kootaan yhden juurielementin tai Fragmentin
  sisään.
- **Inline-tyyli annetaan JavaScript-oliona**, jonka CSS-ominaisuudet kirjoitetaan
  yleensä camelCase-muodossa.
- **JSX-komponenttien nimet alkavat isolla kirjaimella.** Pienellä alkavat
  nimet tulkitaan HTML-elementeiksi.
- **JSX-kommentit kirjoitetaan aaltosulkeiden sisään.** Listojen alkioille
  annetaan lisäksi yleensä Reactin `key`-tunniste, joka auttaa Reactia
  seuraamaan alkioiden muutoksia.

Esimerkiksi sama JSX-elementti voi sisältää tavallista HTML-rakennetta,
JavaScript-arvoja ja tapahtumakäsittelijän:

```jsx
<label htmlFor="email">Sähköposti</label>
<input id="email" className="text-input" onChange={handleChange} />
```

## 3. Propsit ja yksisuuntainen tiedonkulku

Propsit ovat komponentille annettavia syötteitä. Ylempi komponentti voi antaa
alemmalle tietoja tai toimintoja. Props-arvot ovat vastaanottavalle
komponentille syötteitä, eikä niitä pidä muuttaa suoraan.

Reactin tiedonkulku on tavallisesti yksisuuntaista: tieto kulkee
komponenttipuussa ylhäältä alaspäin. Tämä tekee tiedon omistajasta ja
alkuperästä helpommin seurattavan.

Yksisuuntaisuus ei estä vuorovaikutusta. Tyypillinen tapahtumaketju on:

1. Käyttäjä toimii, esimerkiksi painaa painiketta tai lähettää lomakkeen.
2. Tapahtumankäsittelijä reagoi toimintaan.
3. Tiedon omistava komponentti päivittää tilaansa.
4. React muodostaa näkymän uudelleen ja välittää päivitetyn tiedon alaspäin.
5. Käyttöliittymä näyttää uuden tilan.

Jos tapahtuma tapahtuu alikomponentissa mutta tieto kuuluu ylemmälle
komponentille, ylempi voi antaa alikomponentille toiminnon propseina.
Alikomponentti kutsuu toimintoa tapahtuman yhteydessä; varsinainen tila
päivitetään edelleen sen omistavassa komponentissa.

## 4. Tila ja tilamuuttujat

Tila eli state on komponentin muistissa säilyvää muuttuvaa tietoa. Sitä voi
ajatella tilamuuttujina: kukin tilamuuttuja kuvaa yhtä käyttöliittymän kannalta
olennaista asiaa, kuten valittua välilehteä, lomakearvoa, tietolistaa tai
virheilmoitusta. Tila pidetään erillään, kun tiedot voivat muuttua itsenäisesti.

Reactin `useState` luo tilamuuttujan ja siihen liittyvän päivitystoiminnon.
Päivitystoiminnon kutsuminen pyytää Reactia tallentamaan uuden arvon ja
renderöimään komponentin uudelleen. Tavallinen JavaScript-muuttuja ei säily
arvoaan renderöintien yli eikä käynnistä päivitystä.

Tilan päivityksessä vanhaa taulukkoa tai oliota ei yleensä muuteta suoraan.
Sen sijaan luodaan uusi arvo. Jos uusi arvo riippuu edellisestä tilasta, päivitys
on hyvä laskea päivitystoiminnon saamasta ajantasaisesta arvosta. Tämä vähentää
vanhentuneeseen tilaan liittyviä ongelmia.

Tila kuuluu komponentille, joka vastaa kyseisestä tiedosta. Jos useampi
komponentti tarvitsee saman tilan, sen voi siirtää niiden yhteiseen ylempään
komponenttiin ja antaa tarvittavat arvot sekä päivitystoiminnot propseina.

## 5. Renderöinti ja näkymän päivittyminen

Renderöinti tarkoittaa, että React suorittaa komponentit nykyisten propsien ja
tilan perusteella ja laskee uuden käyttöliittymäkuvauksen. Se ei tarkoita, että
koko sivu ladattaisiin uudelleen. React päivittää selaimessa tarvittavat
näkymän osat.

Käyttöliittymän voi ymmärtää nykyisen tilan kuvana: samalla tilalla ja samoilla
propseilla komponentin pitäisi kuvata sama näkymä. Siksi renderöinnin aikana
vältetään sivuvaikutuksia, kuten ajastimien käynnistämistä tai verkkopyyntöjä.

## 6. Listat ja avaimet

Toistuvia tietoja näytetään usein muodostamalla jokaisesta listan alkiosta
oma käyttöliittymäosa. React tarvitsee tällaisille alkioille vakaat ja
sisarusten kesken yksilölliset avaimet. Avain auttaa Reactia tunnistamaan, mikä
alkio lisättiin, poistettiin tai muuttui.

Avaimen tulisi perustua alkion pysyvään tunnisteeseen. Listan järjestysnumero
ei yleensä ole sopiva tunniste, jos alkioita voidaan poistaa, järjestää tai
lisätä keskelle listaa. Listan merkit, sisennykset ja ulkoasu määräytyvät lisäksi
HTML-rakenteen ja CSS:n perusteella.

## 7. Tapahtumat ja lomakkeet

Tapahtumia ovat esimerkiksi napsautukset, näppäimistön syöte ja lomakkeen
lähettäminen. Tapahtumankäsittelijä suorittaa tapahtumaan liittyvän toiminnan.
Lomakkeen lähetyksessä selaimen oletustoiminto voidaan estää, jos sovellus
käsittelee tiedot itse eikä halua sivun latautuvan uudelleen.

Syötekenttä voi olla hallittu tai hallitsematon:

- **Hallitsemattomassa kentässä** selain ylläpitää arvoa. Sovellus voi lukea
  arvon esimerkiksi lomakkeen lähetyksen yhteydessä.
- **Hallitussa kentässä** Reactin tila sisältää arvon. Käyttäjän syöte päivittää
  tilaa, jolloin käyttöliittymä voi reagoida kirjoittamiseen heti.

Valitse tapa tarpeen mukaan. Jos arvoa tarvitaan vasta lähetyksessä,
hallitsematon kenttä voi olla yksinkertaisempi. Jos arvoa validoidaan tai
käytetään kirjoittamisen aikana, hallittu kenttä voi sopia paremmin.

Käyttäjän syötteet kannattaa tarkistaa ennen käsittelyä. Virheviestin tulee
kertoa selkeästi, mikä meni pieleen ja miten käyttäjä voi jatkaa.

## 8. Palvelinpyynnöt ja ulkoiset järjestelmät

Sovellus voi hakea ja tallentaa tietoa HTTP-rajapinnan kautta. Pyyntöihin voi
käyttää esimerkiksi selaimen `fetch`-toimintoa tai Axios-kirjastoa. Palvelimen
vastaus päivitetään Reactin tilaan, jos sen pitää näkyä käyttöliittymässä.

Pyynnön ajankohta riippuu sen tarkoituksesta:

- Käyttöliittymän alustuksessa tarvittavan tiedon haku voidaan tehdä efektissä.
- Käyttäjän toiminnasta seuraava tallennuspyyntö tehdään tavallisesti
  tapahtumankäsittelijässä.
- Tallennuksen jälkeen sovellus voi käyttää palvelimen palauttamaa tietuetta
  tai hakea ajantasaisen listan uudelleen palvelimelta.

Verkkopyyntö voi epäonnistua. Sovelluksen tulee käsitellä virhe ja kertoa
käyttäjälle, onnistuiko tallennus tai tiedon lataaminen. Latauksen epäonnistuessa
käyttöliittymässä voidaan näyttää virheen lisäksi esimerkiksi uudelleenyrityksen
mahdollisuus.

Tapahtumaolio kuvaa tapahtuman käsittelyä. `currentTarget` viittaa siihen
elementtiin, johon käsittelijä on liitetty. Jos elementtiä tarvitaan
asynkronisen toiminnon jälkeen, viittaus kannattaa ottaa talteen ennen
odottamista, sillä käsittelijän päätyttyä `currentTarget` ei ole enää käytettävissä.

## 9. Efektit ja siivous

Reactin efektiä käytetään, kun komponentin pitää synkronoida toimintaansa
Reactin ulkopuolisen järjestelmän kanssa. Tällaisia tilanteita ovat esimerkiksi
verkkoyhteyden avaaminen, selaimen tapahtumakuuntelija tai ajastin.

Efekti määrittelee myös, milloin synkronointi tarvitaan. Jos efekti luo
ajastimen tai tapahtumakuuntelijan, se tulee siivota, kun toiminto ei ole enää
tarpeellinen tai komponentti poistuu. Näin vältetään päällekkäiset ajastimet,
ylimääräiset kuuntelijat ja tarpeettomat pyynnöt.

Kaikki asynkroninen toiminta ei kuulu efektiin. Käyttäjän käynnistämä toiminto,
kuten tallennus painikkeen painamisen jälkeen, kuuluu yleensä kyseisen
tapahtuman käsittelijään.

## 10. Moduulit ja sovelluksen rakenne

Moduulit jakavat sovelluksen osiin. Moduuli voi tuoda käyttöön toisen moduulin
komponentteja tai apufunktioita ja viedä omia toimintojaan muiden käytettäväksi.
Selkeä rakenne helpottaa vastuiden ja riippuvuuksien ymmärtämistä.

Vältä kehämäisiä riippuvuuksia, joissa kaksi moduulia tuo toisensa käyttöön.
Jaetun tiedon tai vakioiden sijoittaminen erilliseen moduuliin voi tehdä
riippuvuuksista selkeämpiä. Muuttuvan käyttöliittymätiedon omistajuus kannattaa
sen sijaan ilmaista tilan ja propsien avulla, ei globaalilla muuttujalla.

## 11. CSS, responsiivisuus ja saavutettavuus

CSS määrittää käyttöliittymän ulkoasun ja asettelun. React kuvaa sisällön ja
tilan; CSS vastaa niiden visuaalisesta esityksestä.

Mobile-first-tyylityksessä perustyylit suunnitellaan kapealle näytölle ja
leveämmille näytöille lisätään tarvittavat muutokset. Väriteemat voidaan
mukauttaa esimerkiksi käyttäjän järjestelmäasetuksen mukaan, mutta tekstin ja
taustan riittävä kontrasti on säilytettävä.

Saavutettavuudessa käytetään tarkoitukseen sopivia HTML-elementtejä,
lomakekentille näkyviä nimiä sekä näppäimistöllä toimivia painikkeita ja
linkkejä. Fokus tulee olla havaittavissa, eikä virhettä ilmaista pelkällä
värillä. Dynaamiset päivitykset ja virheviestit kannattaa tehdä ymmärrettäviksi
myös aputeknologioille.

## 12. Virheiden selvittäminen

Kun toiminta ei vastaa odotuksia:

1. Tarkista selaimen konsolin ensimmäinen sovellukseen liittyvä virhe.
2. Selvitä, mistä props tai tilamuuttuja saa arvonsa.
3. Varmista, että tila päivitetään Reactin päivitystoiminnolla.
4. Tarkista verkkopyynnön tulos ja käsittele epäonnistuminen näkyvästi.
5. Testaa sekä tavallinen käyttötilanne että reunatapaukset, kuten tyhjä tai
   virheellinen syöte.
6. Suorita projektin lint-, testaus- ja koontikomennot, jos ne ovat käytössä.

## Keskeiset käsitteet

| Käsite | Merkitys |
| --- | --- |
| Komponentti | Uudelleenkäytettävä käyttöliittymän osa. |
| JSX | JavaScriptissä käytettävä HTML:n kaltainen käyttöliittymän kuvaustapa. |
| Propsit | Komponentille annetut syötteet ja toiminnot. |
| Tila (state) | Komponentin muuttuva tieto, jonka päivitys voi muuttaa näkymää. |
| Renderöinti | Käyttöliittymäkuvauksen muodostaminen nykyisillä tiedoilla. |
| Tapahtuma | Käyttäjän tai selaimen toiminto, johon sovellus voi reagoida. |
| Avain (key) | Listan alkion vakaa tunniste, jonka avulla React seuraa alkioita. |
| Sivuvaikutus | Renderöinnin ulkopuolinen synkronointi, kuten ajastin tai verkkopyyntö. |
| DOM | Selaimen muistissa oleva dokumentin rakenne. |
| Responsiivisuus | Käyttöliittymän mukautuminen eri näyttöihin ja käyttötilanteisiin. |
