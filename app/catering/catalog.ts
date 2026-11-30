export type CatalogLanguage = "fi" | "en";

type Localized = Record<CatalogLanguage, string>;
export type CatalogProduct = {
  id: string;
  name: Localized;
  details: Localized;
  price: number | null;
  unit: Localized;
  minimum: number;
  image: string;
  distance?: string;
};

export const categories: { id: string; name: Localized; products: CatalogProduct[] }[] = [
  {
    "id": "aamiaiset-ja-brunssit",
    "name": {
      "fi": "Aamiaiset ja brunssit",
      "en": "Breakfast and brunch"
    },
    "products": [
      {
        "id": "kiikku-catering-001",
        "name": {
          "fi": "Aamiaissämpylä kinkulla ja juustolla",
          "en": "Ham and cheese breakfast roll"
        },
        "details": {
          "fi": "Salaattia, kurkkua ja talon levitettä",
          "en": "Lettuce, cucumber and house spread"
        },
        "price": 6.2,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/001.webp"
      },
      {
        "id": "kiikku-catering-002",
        "name": {
          "fi": "Täytetty karjalanpiirakka",
          "en": "Karelian pasty with egg butter"
        },
        "details": {
          "fi": "Munavoita ja ruohosipulia",
          "en": "Egg butter and chives"
        },
        "price": 3.8,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/002.webp"
      },
      {
        "id": "kiikku-catering-003",
        "name": {
          "fi": "Kaurapuuro ja marjat",
          "en": "Porridge with berries"
        },
        "details": {
          "fi": "Kausimarjoja ja vaahterasiirappia",
          "en": "Seasonal berries and maple syrup"
        },
        "price": 5.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/003.webp"
      },
      {
        "id": "kiikku-catering-004",
        "name": {
          "fi": "Jogurtti, granola ja marjat",
          "en": "Yoghurt, granola and berries"
        },
        "details": {
          "fi": "Annoskulho",
          "en": "Individual bowl"
        },
        "price": 5.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/004.webp"
      },
      {
        "id": "kiikku-catering-005",
        "name": {
          "fi": "Chiavanukas ja mangosose",
          "en": "Chia pudding with mango purée"
        },
        "details": {
          "fi": "Kookospohjainen annos",
          "en": "Coconut-based pudding"
        },
        "price": 6.2,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/005.webp"
      },
      {
        "id": "kiikku-catering-006",
        "name": {
          "fi": "Hedelmä- ja marjatarjotin",
          "en": "Fruit and berry platter"
        },
        "details": {
          "fi": "Omenaa ja päärynää\nViinirypäleitä ja melonia\nKausimarjoja\nVati noin 10 hengelle",
          "en": "Apple and pear\nGrapes and melon\nSeasonal berries\nServes about 10"
        },
        "price": 32,
        "unit": {
          "fi": "10 hlön vati",
          "en": "platter for 10"
        },
        "minimum": 1,
        "image": "/images/catering/006.webp"
      },
      {
        "id": "kiikku-catering-007",
        "name": {
          "fi": "Croissant ja hedelmäsalaatti",
          "en": "Croissant and fruit salad"
        },
        "details": {
          "fi": "Voicroissant\nHedelmäsalaatti omenasta, viinirypäleistä ja melonista",
          "en": "Butter croissant\nApple, grape and melon fruit salad"
        },
        "price": 8.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/007.webp"
      },
      {
        "id": "kiikku-catering-008",
        "name": {
          "fi": "Savulohileipä",
          "en": "Smoked salmon open sandwich"
        },
        "details": {
          "fi": "Sitruunatuorejuustoa ja tilliä",
          "en": "Lemon cream cheese and dill"
        },
        "price": 8.5,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/008.webp"
      },
      {
        "id": "kiikku-catering-009",
        "name": {
          "fi": "Focaccia-aamiaistasku",
          "en": "Breakfast focaccia pocket"
        },
        "details": {
          "fi": "Kananmunaa, pinaattia ja provolonea",
          "en": "Egg, spinach and provolone"
        },
        "price": 8.9,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/009.webp"
      },
      {
        "id": "kiikku-catering-010",
        "name": {
          "fi": "Frittata aamiaiseen",
          "en": "Breakfast frittata"
        },
        "details": {
          "fi": "Perunaa, purjoa ja parmesaania",
          "en": "Potato, leek and Parmesan"
        },
        "price": 7.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/010.webp"
      },
      {
        "id": "kiikku-catering-011",
        "name": {
          "fi": "Kiikun brunssi",
          "en": "Kiikku brunch"
        },
        "details": {
          "fi": "Sämpylöitä, voita, kinkkua ja juustoa\nYrttimunakasta\nJogurttia, granolaa ja kausihedelmiä\nKahvia ja appelsiinimehua",
          "en": "Bread rolls, butter, ham and cheese\nHerb omelette\nYoghurt, granola and seasonal fruit\nCoffee and orange juice"
        },
        "price": 27.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/011.webp"
      },
      {
        "id": "kiikku-catering-012",
        "name": {
          "fi": "Brunssi all’italiana",
          "en": "Brunch all’italiana"
        },
        "details": {
          "fi": "Rosmariinifocacciaa\nPeruna-purjofrittataa\nProsciuttoa, salamia ja oliiveja\nHedelmiä, kahvia ja appelsiinimehua",
          "en": "Rosemary focaccia\nPotato and leek frittata\nProsciutto, salami and olives\nFruit, coffee and orange juice"
        },
        "price": 32.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/012.webp"
      }
    ]
  },
  {
    "id": "alkupalat",
    "name": {
      "fi": "Alkupalat",
      "en": "Starters"
    },
    "products": [
      {
        "id": "kiikku-catering-013",
        "name": {
          "fi": "Prosciutto e melone",
          "en": "Prosciutto e melone"
        },
        "details": {
          "fi": "Ilmakuivattua kinkkua ja melonia",
          "en": "Dry-cured ham with melon"
        },
        "price": 7.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/013.webp"
      },
      {
        "id": "kiikku-catering-014",
        "name": {
          "fi": "Insalata caprese",
          "en": "Insalata caprese"
        },
        "details": {
          "fi": "Tomaattia, mozzarellaa, basilikaa ja oliiviöljyä",
          "en": "Tomato, mozzarella, basil and olive oil"
        },
        "price": 7.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/014.webp"
      },
      {
        "id": "kiikku-catering-015",
        "name": {
          "fi": "Vitello tonnato",
          "en": "Vitello tonnato"
        },
        "details": {
          "fi": "Ohueksi leikattua vasikkaa, tonnikalakastiketta ja kapriksia",
          "en": "Thinly sliced veal, tuna sauce and capers"
        },
        "price": 12.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/015.webp"
      },
      {
        "id": "kiikku-catering-016",
        "name": {
          "fi": "Burrata ja paahdettu tomaatti",
          "en": "Burrata with roasted tomatoes"
        },
        "details": {
          "fi": "Burrataa, kirsikkatomaatteja ja basilikaa",
          "en": "Burrata, cherry tomatoes and basil"
        },
        "price": 10.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/016.webp"
      },
      {
        "id": "kiikku-catering-017",
        "name": {
          "fi": "Bruschetta al pomodoro",
          "en": "Tomato bruschetta"
        },
        "details": {
          "fi": "Paahdettua leipää, tomaattia ja basilikaa",
          "en": "Toasted bread with tomato and basil"
        },
        "price": 3.2,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/017.webp"
      },
      {
        "id": "kiikku-catering-018",
        "name": {
          "fi": "Crostini, sienet ja mascarpone",
          "en": "Mushroom and mascarpone crostini"
        },
        "details": {
          "fi": "Paahdettua leipää ja sienitäytettä",
          "en": "Toasted bread with mushroom topping"
        },
        "price": 3.5,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/018.webp"
      },
      {
        "id": "kiikku-catering-019",
        "name": {
          "fi": "Antipastolautanen",
          "en": "Antipasto platter"
        },
        "details": {
          "fi": "Prosciuttoa ja salamia\nMozzarellaa ja parmesaania\nOliiveja ja marinoitua paprikaa\nPaahdettua kesäkurpitsaa",
          "en": "Prosciutto and salami\nMozzarella and Parmesan\nOlives and marinated peppers\nRoasted courgette"
        },
        "price": 11.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/019.webp"
      },
      {
        "id": "kiikku-catering-020",
        "name": {
          "fi": "Marinoidut kasvikset ja oliivit",
          "en": "Marinated vegetables and olives"
        },
        "details": {
          "fi": "Paahdettua paprikaa, kesäkurpitsaa ja oliiveja",
          "en": "Roasted peppers, courgettes and olives"
        },
        "price": 6.6,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/020.webp"
      },
      {
        "id": "kiikku-catering-021",
        "name": {
          "fi": "Panzanella",
          "en": "Panzanella"
        },
        "details": {
          "fi": "Tomaatti-leipäsalaatti, kurkkua ja punasipulia",
          "en": "Tomato and bread salad with cucumber and red onion"
        },
        "price": 6.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/021.webp"
      },
      {
        "id": "kiikku-catering-022",
        "name": {
          "fi": "Pinaatti- ja pähkinäsalaatti",
          "en": "Spinach and nut salad"
        },
        "details": {
          "fi": "Omenaa, pähkinöitä ja omenavinaigrettea",
          "en": "Apple, nuts and apple vinaigrette"
        },
        "price": 6.2,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/022.webp"
      },
      {
        "id": "kiikku-catering-023",
        "name": {
          "fi": "Caesarsalaatti",
          "en": "Caesar salad"
        },
        "details": {
          "fi": "Romaine-salaattia, krutonkeja ja parmesaania",
          "en": "Romaine lettuce, croutons and Parmesan"
        },
        "price": 6.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/023.webp"
      },
      {
        "id": "kiikku-catering-024",
        "name": {
          "fi": "Kylmäsavulohirulla",
          "en": "Cold-smoked salmon roll"
        },
        "details": {
          "fi": "Tillituorejuustoa ja sitruunaa",
          "en": "Dill cream cheese and lemon"
        },
        "price": 4.3,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/024.webp"
      },
      {
        "id": "kiikku-catering-025",
        "name": {
          "fi": "Katkarapucocktail",
          "en": "Prawn cocktail"
        },
        "details": {
          "fi": "Sitruunaa, tilliä ja sitrusmajoneesia",
          "en": "Lemon, dill and citrus mayonnaise"
        },
        "price": 9.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/025.webp"
      },
      {
        "id": "kiikku-catering-026",
        "name": {
          "fi": "Punajuuri-vuohenjuustosalaatti",
          "en": "Beetroot and goat’s cheese salad"
        },
        "details": {
          "fi": "Paahdettua punajuurta ja omenavinaigrettea",
          "en": "Roasted beetroot and apple vinaigrette"
        },
        "price": 7.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/026.webp"
      }
    ]
  },
  {
    "id": "lampimat-ruoat",
    "name": {
      "fi": "Lämpimät ruoat",
      "en": "Hot dishes"
    },
    "products": [
      {
        "id": "kiikku-catering-027",
        "name": {
          "fi": "Yrttipaahdettu broileri",
          "en": "Herb-roasted chicken"
        },
        "details": {
          "fi": "Paahdettuja perunoita ja kauden kasviksia",
          "en": "Roast potatoes and seasonal vegetables"
        },
        "price": 17.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/027.webp"
      },
      {
        "id": "kiikku-catering-028",
        "name": {
          "fi": "Uunilohi ja tillikastike",
          "en": "Oven-baked salmon with dill sauce"
        },
        "details": {
          "fi": "Perunoita ja lämpimiä kasviksia",
          "en": "Potatoes and warm vegetables"
        },
        "price": 21.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/028.webp"
      },
      {
        "id": "kiikku-catering-029",
        "name": {
          "fi": "Lihapullat ja perunamuusi",
          "en": "Meatballs and mashed potatoes"
        },
        "details": {
          "fi": "Kermakastiketta, puolukkaa ja suolakurkkua",
          "en": "Cream sauce, lingonberries and pickled cucumber"
        },
        "price": 16.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/029.webp"
      },
      {
        "id": "kiikku-catering-030",
        "name": {
          "fi": "Karjalanpaisti",
          "en": "Karelian meat stew"
        },
        "details": {
          "fi": "Perunamuusia ja uunijuureksia",
          "en": "Mashed potatoes and roasted root vegetables"
        },
        "price": 19.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/030.webp"
      },
      {
        "id": "kiikku-catering-031",
        "name": {
          "fi": "Härän pitkään haudutettu pata",
          "en": "Slow-cooked beef stew"
        },
        "details": {
          "fi": "Perunagratiinia ja juureksia",
          "en": "Potato gratin and root vegetables"
        },
        "price": 23.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/031.webp"
      },
      {
        "id": "kiikku-catering-032",
        "name": {
          "fi": "Kermainen lohikeitto",
          "en": "Creamy salmon soup"
        },
        "details": {
          "fi": "Ruisleipää ja voita",
          "en": "Rye bread and butter"
        },
        "price": 14.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/032.webp"
      },
      {
        "id": "kiikku-catering-033",
        "name": {
          "fi": "Paahdettu kukkakaali ja kikherneet",
          "en": "Roasted cauliflower and chickpeas"
        },
        "details": {
          "fi": "Tahinikastiketta, yrttiöljyä ja riisiä",
          "en": "Tahini sauce, herb oil and rice"
        },
        "price": 16.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/033.webp"
      },
      {
        "id": "kiikku-catering-034",
        "name": {
          "fi": "Lasagne al ragù",
          "en": "Lasagne al ragù"
        },
        "details": {
          "fi": "Naudanliharagùta ja béchamelkastiketta",
          "en": "Beef ragù and béchamel sauce"
        },
        "price": 18.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/034.webp"
      },
      {
        "id": "kiikku-catering-035",
        "name": {
          "fi": "Kasvislasagne",
          "en": "Vegetable lasagne"
        },
        "details": {
          "fi": "Pinaattia, ricottaa ja tomaattikastiketta",
          "en": "Spinach, ricotta and tomato sauce"
        },
        "price": 17.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/035.webp"
      },
      {
        "id": "kiikku-catering-036",
        "name": {
          "fi": "Melanzane alla parmigiana",
          "en": "Melanzane alla parmigiana"
        },
        "details": {
          "fi": "Munakoisoa, tomaattia, mozzarellaa ja parmesaania",
          "en": "Aubergine, tomato, mozzarella and Parmesan"
        },
        "price": 17.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/036.webp"
      },
      {
        "id": "kiikku-catering-037",
        "name": {
          "fi": "Penne, broileri ja basilika-pesto",
          "en": "Chicken and basil pesto penne"
        },
        "details": {
          "fi": "Pastaa, broileria ja kirsikkatomaatteja",
          "en": "Pasta with chicken and cherry tomatoes"
        },
        "price": 17.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/037.webp"
      },
      {
        "id": "kiikku-catering-038",
        "name": {
          "fi": "Penne all’arrabbiata",
          "en": "Penne all’arrabbiata"
        },
        "details": {
          "fi": "Tulista tomaattikastiketta ja persiljaa",
          "en": "Spicy tomato sauce and parsley"
        },
        "price": 15.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/038.webp"
      },
      {
        "id": "kiikku-catering-039",
        "name": {
          "fi": "Polpette al sugo",
          "en": "Polpette al sugo"
        },
        "details": {
          "fi": "Italialaisia lihapullia, tomaattikastiketta ja polentaa",
          "en": "Italian meatballs, tomato sauce and polenta"
        },
        "price": 18.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/039.webp"
      },
      {
        "id": "kiikku-catering-040",
        "name": {
          "fi": "Pollo al limone",
          "en": "Pollo al limone"
        },
        "details": {
          "fi": "Sitruunabroileria, rosmariiniperunaa ja kasviksia",
          "en": "Lemon chicken, rosemary potatoes and vegetables"
        },
        "price": 19.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/040.webp"
      },
      {
        "id": "kiikku-catering-041",
        "name": {
          "fi": "Porchetta",
          "en": "Porchetta"
        },
        "details": {
          "fi": "Yrtitettyä porsaanpaistia, uuniperunaa ja salsaverdeä",
          "en": "Herb-seasoned roast pork, roast potatoes and salsa verde"
        },
        "price": 22.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 12,
        "image": "/images/catering/041.webp"
      },
      {
        "id": "kiikku-catering-042",
        "name": {
          "fi": "Ossobuco alla milanese",
          "en": "Ossobuco alla milanese"
        },
        "details": {
          "fi": "Haudutettua vasikanpotkaa, sahramirisottoa ja gremolataa",
          "en": "Braised veal shank, saffron risotto and gremolata"
        },
        "price": 28.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 12,
        "image": "/images/catering/042.webp"
      },
      {
        "id": "kiikku-catering-043",
        "name": {
          "fi": "Sienirisotto",
          "en": "Mushroom risotto"
        },
        "details": {
          "fi": "Sieniä ja parmesaania. Viimeistellään tarjoiluhetkeen.",
          "en": "Mushrooms and Parmesan. Finished just before serving."
        },
        "price": 19.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 12,
        "image": "/images/catering/043.webp"
      },
      {
        "id": "kiikku-catering-044",
        "name": {
          "fi": "Ravioli, ricotta ja pinaatti",
          "en": "Ricotta and spinach ravioli"
        },
        "details": {
          "fi": "Salvia-voikastiketta ja parmesaania",
          "en": "Sage butter and Parmesan"
        },
        "price": 20.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/044.webp"
      },
      {
        "id": "kiikku-catering-045",
        "name": {
          "fi": "Rosmariiniperunat",
          "en": "Rosemary potatoes"
        },
        "details": {
          "fi": "Lisäke, noin 180 g / hlö",
          "en": "Side dish, about 180 g per person"
        },
        "price": 3.6,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/045.webp"
      },
      {
        "id": "kiikku-catering-046",
        "name": {
          "fi": "Paahdetut kauden kasvikset",
          "en": "Roasted seasonal vegetables"
        },
        "details": {
          "fi": "Lisäke, noin 150 g / hlö",
          "en": "Side dish, about 150 g per person"
        },
        "price": 4.2,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/046.webp"
      }
    ]
  },
  {
    "id": "jalkiruoat",
    "name": {
      "fi": "Jälkiruoat",
      "en": "Desserts"
    },
    "products": [
      {
        "id": "kiikku-catering-047",
        "name": {
          "fi": "Tiramisù",
          "en": "Tiramisù"
        },
        "details": {
          "fi": "Kahvia, mascarponea ja kaakaota",
          "en": "Coffee, mascarpone and cocoa"
        },
        "price": 7.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/047.webp"
      },
      {
        "id": "kiikku-catering-048",
        "name": {
          "fi": "Vaniljapannacotta ja marjat",
          "en": "Vanilla panna cotta and berries"
        },
        "details": {
          "fi": "Annoskulho, kotimaisia kausimarjoja saatavuuden mukaan",
          "en": "Individual bowl with seasonal Finnish berries, subject to availability"
        },
        "price": 6.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/048.webp"
      },
      {
        "id": "kiikku-catering-049",
        "name": {
          "fi": "Sitruunapannacotta",
          "en": "Lemon panna cotta"
        },
        "details": {
          "fi": "Sitruunaa ja marjakastiketta",
          "en": "Lemon and berry sauce"
        },
        "price": 6.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/049.webp"
      },
      {
        "id": "kiikku-catering-050",
        "name": {
          "fi": "Suklaamousse",
          "en": "Chocolate mousse"
        },
        "details": {
          "fi": "Tumma suklaa ja vadelma",
          "en": "Dark chocolate and raspberry"
        },
        "price": 6.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/050.webp"
      },
      {
        "id": "kiikku-catering-051",
        "name": {
          "fi": "Marjarahka",
          "en": "Berry quark"
        },
        "details": {
          "fi": "Kausimarjoja ja kauramurua",
          "en": "Seasonal berries and oat crumble"
        },
        "price": 5.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/051.webp"
      },
      {
        "id": "kiikku-catering-052",
        "name": {
          "fi": "Omenapaistos ja vaniljakastike",
          "en": "Baked apples with vanilla sauce"
        },
        "details": {
          "fi": "Uunissa paistettua omenaa ja kauramurua",
          "en": "Oven-baked apple and oat crumble"
        },
        "price": 6.4,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/052.webp"
      },
      {
        "id": "kiikku-catering-053",
        "name": {
          "fi": "Crème brûlée",
          "en": "Crème brûlée"
        },
        "details": {
          "fi": "Vaniljavanukas ja karamellipinta",
          "en": "Vanilla custard with a caramelised top"
        },
        "price": 7.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/053.webp"
      },
      {
        "id": "kiikku-catering-054",
        "name": {
          "fi": "Cannoli sisilialaiseen tapaan",
          "en": "Sicilian-style cannoli"
        },
        "details": {
          "fi": "Rapea kuori, ricottaa ja pistaasia",
          "en": "Crisp shell with ricotta and pistachio"
        },
        "price": 4.9,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/054.webp"
      },
      {
        "id": "kiikku-catering-055",
        "name": {
          "fi": "Affogato",
          "en": "Affogato"
        },
        "details": {
          "fi": "Vaniljajäätelö ja espresso tarjoiluhetkellä",
          "en": "Vanilla ice cream with espresso poured at serving"
        },
        "price": 6.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 12,
        "image": "/images/catering/055.webp"
      },
      {
        "id": "kiikku-catering-056",
        "name": {
          "fi": "Sitruunasorbetti",
          "en": "Lemon sorbet"
        },
        "details": {
          "fi": "Annoskulho, edellyttää kylmäsäilytystä",
          "en": "Individual serving. Keep chilled."
        },
        "price": 5.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/056.webp"
      }
    ]
  },
  {
    "id": "buffetit",
    "name": {
      "fi": "Buffetit",
      "en": "Buffets"
    },
    "products": [
      {
        "id": "kiikku-catering-057",
        "name": {
          "fi": "Kiikun kotiruokabuffet",
          "en": "Kiikku home-style buffet"
        },
        "details": {
          "fi": "Lihapullia ja kermakastiketta\nPerunamuusia ja puolukkaa\nVihersalaattia ja kaali-porkkanasalaattia\nLeipää ja levitettä",
          "en": "Meatballs and cream sauce\nMashed potatoes and lingonberries\nGreen salad and cabbage-carrot salad\nBread and spread"
        },
        "price": 25.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/057.webp"
      },
      {
        "id": "kiikku-catering-058",
        "name": {
          "fi": "Lohibuffet",
          "en": "Salmon buffet"
        },
        "details": {
          "fi": "Uunilohta ja tillikastiketta\nTilliperunoita\nKurkkua, retiisiä ja vihersalaattia\nLeipää ja levitettä",
          "en": "Oven-baked salmon with dill sauce\nDill potatoes\nCucumber, radish and green salad\nBread and spread"
        },
        "price": 31.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/058.webp"
      },
      {
        "id": "kiikku-catering-059",
        "name": {
          "fi": "Sadonkorjuubuffet",
          "en": "Harvest buffet"
        },
        "details": {
          "fi": "Sienipataa\nPaahdettua porkkanaa, palsternakkaa ja punajuurta\nOmena-kaalisalaattia ja vihersalaattia\nLeipää ja levitettä",
          "en": "Mushroom stew\nRoasted carrots, parsnips and beetroot\nApple and cabbage salad and green salad\nBread and spread"
        },
        "price": 29.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/059.webp"
      },
      {
        "id": "kiikku-catering-060",
        "name": {
          "fi": "Italialainen pastabuffet",
          "en": "Italian pasta buffet"
        },
        "details": {
          "fi": "Penne all’arrabbiata\nBroileri-pestopenne\nVihersalaattia\nFocacciaa ja yrttilevitettä",
          "en": "Penne all’arrabbiata\nChicken and pesto penne\nGreen salad\nFocaccia and herb spread"
        },
        "price": 28.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/060.webp"
      },
      {
        "id": "kiikku-catering-061",
        "name": {
          "fi": "Antipasto- ja pastabuffet",
          "en": "Antipasto and pasta buffet"
        },
        "details": {
          "fi": "Prosciuttoa, salamia, oliiveja ja marinoituja kasviksia\nLasagne al ragù\nPanzanellaa\nRosmariinifocacciaa",
          "en": "Prosciutto, salami, olives and marinated vegetables\nLasagne al ragù\nPanzanella\nRosemary focaccia"
        },
        "price": 35.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/061.webp"
      },
      {
        "id": "kiikku-catering-062",
        "name": {
          "fi": "Välimeren kasvisbuffet",
          "en": "Mediterranean vegetable buffet"
        },
        "details": {
          "fi": "Melanzane alla parmigiana\nKikherne-persiljasalaattia\nFocacciaa\nValkopapulevitettä ja oliivitapenadea",
          "en": "Melanzane alla parmigiana\nChickpea and parsley salad\nFocaccia\nWhite bean spread and olive tapenade"
        },
        "price": 31.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/062.webp"
      },
      {
        "id": "kiikku-catering-063",
        "name": {
          "fi": "Toscanalainen buffet",
          "en": "Tuscan buffet"
        },
        "details": {
          "fi": "Porchettaa ja salsaverdeä\nRosmariiniperunoita\nPanzanellaa\nRosmariinifocacciaa",
          "en": "Porchetta and salsa verde\nRosemary potatoes\nPanzanella\nRosemary focaccia"
        },
        "price": 39.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/063.webp"
      },
      {
        "id": "kiikku-catering-064",
        "name": {
          "fi": "Kesäinen grillibuffet",
          "en": "Summer grill buffet"
        },
        "details": {
          "fi": "Grillattua sitruunabroileria ja kasvisvartaita\nPaahdettuja perunoita\nKaali-porkkanasalaattia ja vihersalaattia\nYrttikastiketta",
          "en": "Grilled lemon chicken and vegetable skewers\nRoasted potatoes\nCabbage-carrot salad and green salad\nHerb sauce"
        },
        "price": 36.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/064.webp"
      },
      {
        "id": "kiikku-catering-065",
        "name": {
          "fi": "Keitto- ja leipäbuffet",
          "en": "Soup and bread buffet"
        },
        "details": {
          "fi": "Valitse kermainen lohikeitto tai tomaatti-linssikeitto\nRuisleipää ja focacciaa\nYrttilevitettä ja voita\nVihersalaattia",
          "en": "Choose creamy salmon soup or tomato and lentil soup\nRye bread and focaccia\nHerb spread and butter\nGreen salad"
        },
        "price": 20.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/065.webp"
      }
    ]
  },
  {
    "id": "joulupoyta",
    "name": {
      "fi": "Joulupöytä",
      "en": "Christmas catering"
    },
    "products": [
      {
        "id": "kiikku-catering-066",
        "name": {
          "fi": "Perinteinen joulupöytä",
          "en": "Traditional Finnish Christmas buffet"
        },
        "details": {
          "fi": "Kylmät ruoat: graavilohta, rosollia ja vihersalaattia\nLämpimät ruoat: joulukinkkua ja sinappia\nLisukkeet: porkkana-, lanttu- ja perunalaatikkoa\nLeivät: saaristolaisleipää ja voita",
          "en": "Cold dishes: cured salmon, Finnish beetroot salad and green salad\nHot dishes: Christmas ham and mustard\nSides: carrot, swede and potato casseroles\nBread: Finnish archipelago bread and butter"
        },
        "price": 39.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/066.webp"
      },
      {
        "id": "kiikku-catering-067",
        "name": {
          "fi": "Kiikun juhlavampi joulupöytä",
          "en": "Kiikku festive Christmas buffet"
        },
        "details": {
          "fi": "Kalapöytä: graavilohta, lämminsavulohta ja perunasalaattia\nLämpimät ruoat: joulukinkkua ja sinappia\nLisukkeet: porkkana-, lanttu- ja perunalaatikkoa, rosollia ja vihersalaattia\nLeivät: saaristolaisleipää ja voita\nJälkiruoka: marjapannacotta",
          "en": "Fish selection: cured salmon, hot-smoked salmon and potato salad\nHot dishes: Christmas ham and mustard\nSides: carrot, swede and potato casseroles, beetroot salad and green salad\nBread: Finnish archipelago bread and butter\nDessert: berry panna cotta"
        },
        "price": 49.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/067.webp"
      },
      {
        "id": "kiikku-catering-068",
        "name": {
          "fi": "Kasvisjoulupöytä",
          "en": "Vegetarian Christmas buffet"
        },
        "details": {
          "fi": "Kylmät ruoat: rosollia, vihersalaattia ja marinoitua punajuurta\nPääruoka: sieni-purjopaistosta\nLisukkeet: porkkana-, lanttu- ja perunalaatikkoa\nLeivät: ruisleipää ja yrttilevitettä",
          "en": "Cold dishes: Finnish beetroot salad, green salad and marinated beetroot\nMain: mushroom and leek bake\nSides: carrot, swede and potato casseroles\nBread: rye bread and herb spread"
        },
        "price": 34.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/068.webp"
      },
      {
        "id": "kiikku-catering-069",
        "name": {
          "fi": "Joulu italialaisittain",
          "en": "Italian-style Christmas menu"
        },
        "details": {
          "fi": "Alkupöytä: prosciuttoa, oliiveja ja marinoituja kasviksia\nPääruoka: lasagne al ragù\nLisukkeet: rosmariinifocacciaa ja vihersalaattia\nJälkiruoka: panettonea ja vaniljakastiketta",
          "en": "Starters: prosciutto, olives and marinated vegetables\nMain: lasagne al ragù\nSides: rosemary focaccia and green salad\nDessert: panettone and vanilla sauce"
        },
        "price": 43.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/069.webp"
      },
      {
        "id": "kiikku-catering-070",
        "name": {
          "fi": "Joululaatikot",
          "en": "Finnish Christmas casseroles"
        },
        "details": {
          "fi": "Porkkanalaatikkoa, noin 500 g\nLanttulaatikkoa, noin 500 g\nPerunalaatikkoa, noin 500 g",
          "en": "Carrot casserole, about 500 g\nSwede casserole, about 500 g\nPotato casserole, about 500 g"
        },
        "price": 29,
        "unit": {
          "fi": "1,5 kg setti",
          "en": "1.5 kg set"
        },
        "minimum": 1,
        "image": "/images/catering/070.webp"
      },
      {
        "id": "kiikku-catering-071",
        "name": {
          "fi": "Graavilohivati joulupöytään",
          "en": "Christmas cured salmon platter"
        },
        "details": {
          "fi": "Graavilohta ja tilliä 10 hengelle",
          "en": "Cured salmon and dill, serves 10"
        },
        "price": 49,
        "unit": {
          "fi": "10 hlön vati",
          "en": "platter for 10"
        },
        "minimum": 1,
        "image": "/images/catering/071.webp"
      },
      {
        "id": "kiikku-catering-072",
        "name": {
          "fi": "Joulukinkku viipaleina",
          "en": "Sliced Christmas ham"
        },
        "details": {
          "fi": "Sinappia erikseen",
          "en": "Mustard served separately"
        },
        "price": 34,
        "unit": {
          "fi": "1 kg",
          "en": "1 kg"
        },
        "minimum": 1,
        "image": "/images/catering/072.webp"
      },
      {
        "id": "kiikku-catering-073",
        "name": {
          "fi": "Joulutorttu",
          "en": "Finnish Christmas pastry"
        },
        "details": {
          "fi": "Luumutäytteinen tähtitorttu",
          "en": "Star-shaped pastry with plum filling"
        },
        "price": 2.9,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/073.webp"
      }
    ]
  },
  {
    "id": "juhlapoydat",
    "name": {
      "fi": "Juhlapöydät",
      "en": "Celebration menus"
    },
    "products": [
      {
        "id": "kiikku-catering-074",
        "name": {
          "fi": "Kiikun juhlapöytä",
          "en": "Kiikku celebration menu"
        },
        "details": {
          "fi": "Alkuruoka: kylmäsavulohirulla ja vihersalaattia\nPääruoka: valitse uunilohi tai yrttipaahdettu broileri\nLisukkeet: tilliperunoita ja paahdettuja kauden kasviksia\nJälkiruoka: marjapannacotta",
          "en": "Starter: cold-smoked salmon roll and green salad\nMain: choose oven-baked salmon or herb-roasted chicken\nSides: dill potatoes and roasted seasonal vegetables\nDessert: berry panna cotta"
        },
        "price": 44.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/074.webp"
      },
      {
        "id": "kiikku-catering-075",
        "name": {
          "fi": "Kiikun kalajuhlapöytä",
          "en": "Kiikku fish celebration menu"
        },
        "details": {
          "fi": "Alkuruoka: graavilohta, kylmäsavulohta ja tilliperunasalaattia\nPääruoka: uunilohi ja sitruuna-tillikastike\nLisukkeet: tilliperunoita ja kauden kasviksia\nJälkiruoka: marjarahka ja kauramurua",
          "en": "Starter: cured salmon, cold-smoked salmon and dill potato salad\nMain: oven-baked salmon with lemon and dill sauce\nSides: dill potatoes and seasonal vegetables\nDessert: berry quark and oat crumble"
        },
        "price": 49.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/075.webp"
      },
      {
        "id": "kiikku-catering-076",
        "name": {
          "fi": "Italialainen kolmen ruokalajin menu",
          "en": "Italian three-course menu"
        },
        "details": {
          "fi": "Alkuruoka: insalata caprese\nPääruoka: pollo al limone, rosmariiniperunoita ja paahdettuja kasviksia\nJälkiruoka: tiramisù",
          "en": "Starter: insalata caprese\nMain: pollo al limone with rosemary potatoes and roasted vegetables\nDessert: tiramisù"
        },
        "price": 46.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/076.webp"
      },
      {
        "id": "kiikku-catering-077",
        "name": {
          "fi": "Piemontelainen juhlamenu",
          "en": "Piedmont-style celebration menu"
        },
        "details": {
          "fi": "Alkuruoka: vitello tonnato ja kapriksia\nPääruoka: naudanpunaviinipataa, polentaa ja paahdettuja juureksia\nJälkiruoka: vaniljapannacotta ja marjakastiketta",
          "en": "Starter: vitello tonnato and capers\nMain: beef braised in red wine, polenta and roasted root vegetables\nDessert: vanilla panna cotta and berry sauce"
        },
        "price": 59.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/077.webp"
      },
      {
        "id": "kiikku-catering-078",
        "name": {
          "fi": "Kasvisjuhlapöytä",
          "en": "Vegetarian celebration menu"
        },
        "details": {
          "fi": "Alkuruoka: burrataa ja paahdettuja kirsikkatomaatteja\nPääruoka: melanzane alla parmigiana\nLisukkeet: rosmariiniperunoita ja vihersalaattia\nJälkiruoka: sitruunapannacotta",
          "en": "Starter: burrata and roasted cherry tomatoes\nMain: melanzane alla parmigiana\nSides: rosemary potatoes and green salad\nDessert: lemon panna cotta"
        },
        "price": 44.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/078.webp"
      },
      {
        "id": "kiikku-catering-079",
        "name": {
          "fi": "Kylmä juhlapöytä",
          "en": "Cold celebration buffet"
        },
        "details": {
          "fi": "Lämminsavulohta, ilmakuivattua kinkkua ja salamia\nPeruna-tillisalaattia ja vihersalaattia\nSaaristolaisleipää, focacciaa ja yrttilevitettä",
          "en": "Hot-smoked salmon, dry-cured ham and salami\nPotato and dill salad and green salad\nFinnish archipelago bread, focaccia and herb spread"
        },
        "price": 31.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/079.webp"
      },
      {
        "id": "kiikku-catering-080",
        "name": {
          "fi": "Cocktailvastaanotto",
          "en": "Cocktail reception"
        },
        "details": {
          "fi": "Kuusi suolaista palaa / hlö: savulohinappi, capresevarras, arancini, crostini, piiraspala ja katkarapuleipänen\nYksi makea pala / hlö: pieni cannolo",
          "en": "Six savoury bites per person: smoked salmon rye bite, caprese skewer, arancini, crostini, savoury pie and prawn canapé\nOne sweet bite per person: mini cannolo"
        },
        "price": 26.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 20,
        "image": "/images/catering/080.webp"
      },
      {
        "id": "kiikku-catering-081",
        "name": {
          "fi": "Lasten juhla-annos",
          "en": "Children’s celebration meal"
        },
        "details": {
          "fi": "Valitse lihapullat ja perunamuusi tai tomaattipasta\nKurkkutikkuja ja porkkanatikkuja",
          "en": "Choose meatballs and mashed potatoes or tomato pasta\nCucumber and carrot sticks"
        },
        "price": 10.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 5,
        "image": "/images/catering/081.webp"
      }
    ]
  },
  {
    "id": "suolaiset-juhlaherkut",
    "name": {
      "fi": "Suolaiset juhlaherkut",
      "en": "Savoury bites"
    },
    "products": [
      {
        "id": "kiikku-catering-082",
        "name": {
          "fi": "Kinkkuvoileipäkakku",
          "en": "Ham sandwich cake"
        },
        "details": {
          "fi": "Noin 15 annosta",
          "en": "About 15 servings"
        },
        "price": 64,
        "unit": {
          "fi": "kakku 15 hlö",
          "en": "cake for 15"
        },
        "minimum": 1,
        "image": "/images/catering/082.webp"
      },
      {
        "id": "kiikku-catering-083",
        "name": {
          "fi": "Lohivoileipäkakku",
          "en": "Salmon sandwich cake"
        },
        "details": {
          "fi": "Noin 15 annosta",
          "en": "About 15 servings"
        },
        "price": 72,
        "unit": {
          "fi": "kakku 15 hlö",
          "en": "cake for 15"
        },
        "minimum": 1,
        "image": "/images/catering/083.webp"
      },
      {
        "id": "kiikku-catering-084",
        "name": {
          "fi": "Kasvisvoileipäkakku",
          "en": "Vegetable sandwich cake"
        },
        "details": {
          "fi": "Paahdettuja kasviksia ja tuorejuustoa",
          "en": "Roasted vegetables and cream cheese"
        },
        "price": 62,
        "unit": {
          "fi": "kakku 15 hlö",
          "en": "cake for 15"
        },
        "minimum": 1,
        "image": "/images/catering/084.webp"
      },
      {
        "id": "kiikku-catering-085",
        "name": {
          "fi": "Kinkku-juustopiiras",
          "en": "Ham and cheese pie"
        },
        "details": {
          "fi": "Noin 10 palaa",
          "en": "About 10 slices"
        },
        "price": 32,
        "unit": {
          "fi": "piiras 10 palaa",
          "en": "pie, 10 slices"
        },
        "minimum": 1,
        "image": "/images/catering/085.webp"
      },
      {
        "id": "kiikku-catering-086",
        "name": {
          "fi": "Pinaatti-fetapiiras",
          "en": "Spinach and feta pie"
        },
        "details": {
          "fi": "Noin 10 palaa",
          "en": "About 10 slices"
        },
        "price": 33,
        "unit": {
          "fi": "piiras 10 palaa",
          "en": "pie, 10 slices"
        },
        "minimum": 1,
        "image": "/images/catering/086.webp"
      },
      {
        "id": "kiikku-catering-087",
        "name": {
          "fi": "Täytetty croissant",
          "en": "Filled croissant"
        },
        "details": {
          "fi": "Kinkku-juusto tai kasvis",
          "en": "Choose ham and cheese or vegetable filling"
        },
        "price": 5.9,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/087.webp"
      },
      {
        "id": "kiikku-catering-088",
        "name": {
          "fi": "Ruisnapit ja savulohitahna",
          "en": "Smoked salmon rye bites"
        },
        "details": {
          "fi": "Yksi suupala",
          "en": "Bite-sized rye crisp with smoked salmon spread"
        },
        "price": 3.4,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 15,
        "image": "/images/catering/088.webp"
      },
      {
        "id": "kiikku-catering-089",
        "name": {
          "fi": "Katkarapuleipänen",
          "en": "Prawn canapé"
        },
        "details": {
          "fi": "Katkarapuja, sitruunaa ja tilliä",
          "en": "Prawns, lemon and dill"
        },
        "price": 4.2,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/089.webp"
      },
      {
        "id": "kiikku-catering-090",
        "name": {
          "fi": "Focaccia rosmariinilla",
          "en": "Rosemary focaccia"
        },
        "details": {
          "fi": "Leipä noin 12 palaa",
          "en": "Loaf, about 12 slices"
        },
        "price": 19,
        "unit": {
          "fi": "12 palan leipä",
          "en": "loaf, 12 slices"
        },
        "minimum": 1,
        "image": "/images/catering/090.webp"
      },
      {
        "id": "kiikku-catering-091",
        "name": {
          "fi": "Täytetty focaccia",
          "en": "Filled focaccia"
        },
        "details": {
          "fi": "Mozzarellaa, tomaattia, rucolaa ja pestoa",
          "en": "Mozzarella, tomato, rocket and pesto"
        },
        "price": 7.2,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/091.webp"
      },
      {
        "id": "kiikku-catering-092",
        "name": {
          "fi": "Arancini, mozzarella ja tomaatti",
          "en": "Mozzarella and tomato arancini"
        },
        "details": {
          "fi": "Rapea riisipallo",
          "en": "Crispy rice ball"
        },
        "price": 3.6,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/092.webp"
      },
      {
        "id": "kiikku-catering-093",
        "name": {
          "fi": "Pizzetta margherita",
          "en": "Pizzetta margherita"
        },
        "details": {
          "fi": "Pieni tomaatti-mozzarellapizza",
          "en": "Small tomato and mozzarella pizza"
        },
        "price": 4.5,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/093.webp"
      },
      {
        "id": "kiikku-catering-094",
        "name": {
          "fi": "Capresevarras",
          "en": "Caprese skewer"
        },
        "details": {
          "fi": "Kirsikkatomaattia, mozzarellaa ja basilikaa",
          "en": "Cherry tomato, mozzarella and basil"
        },
        "price": 3.2,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/094.webp"
      },
      {
        "id": "kiikku-catering-095",
        "name": {
          "fi": "Mortadella-pistaasicrostini",
          "en": "Mortadella and pistachio crostini"
        },
        "details": {
          "fi": "Mortadellaa ja pistaasikreemiä",
          "en": "Mortadella and pistachio cream"
        },
        "price": 3.9,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 12,
        "image": "/images/catering/095.webp"
      },
      {
        "id": "kiikku-catering-096",
        "name": {
          "fi": "Cocktailpalalajitelma",
          "en": "Cocktail bite selection"
        },
        "details": {
          "fi": "5 savulohiruisnappia\n5 capresevarrasta\n5 kinkku-juustopiiraspalaa\n5 sieni-mascarponecrostinia",
          "en": "5 smoked salmon rye bites\n5 caprese skewers\n5 ham and cheese pie bites\n5 mushroom and mascarpone crostini"
        },
        "price": 59,
        "unit": {
          "fi": "20 kpl vati",
          "en": "platter of 20"
        },
        "minimum": 1,
        "image": "/images/catering/096.webp"
      }
    ]
  },
  {
    "id": "kakut-ja-makeat",
    "name": {
      "fi": "Kakut ja makeat",
      "en": "Cakes and sweets"
    },
    "products": [
      {
        "id": "kiikku-catering-097",
        "name": {
          "fi": "Mansikkakermakakku",
          "en": "Strawberry cream cake"
        },
        "details": {
          "fi": "Noin 12 annosta",
          "en": "About 12 servings"
        },
        "price": 57,
        "unit": {
          "fi": "kakku 12 hlö",
          "en": "cake for 12"
        },
        "minimum": 1,
        "image": "/images/catering/097.webp"
      },
      {
        "id": "kiikku-catering-098",
        "name": {
          "fi": "Suklaavadelmakakku",
          "en": "Chocolate and raspberry cake"
        },
        "details": {
          "fi": "Noin 12 annosta",
          "en": "About 12 servings"
        },
        "price": 63,
        "unit": {
          "fi": "kakku 12 hlö",
          "en": "cake for 12"
        },
        "minimum": 1,
        "image": "/images/catering/098.webp"
      },
      {
        "id": "kiikku-catering-099",
        "name": {
          "fi": "Sitruunajuustokakku",
          "en": "Lemon cheesecake"
        },
        "details": {
          "fi": "Noin 12 annosta",
          "en": "About 12 servings"
        },
        "price": 59,
        "unit": {
          "fi": "kakku 12 hlö",
          "en": "cake for 12"
        },
        "minimum": 1,
        "image": "/images/catering/099.webp"
      },
      {
        "id": "kiikku-catering-100",
        "name": {
          "fi": "Porkkanakakku",
          "en": "Carrot cake"
        },
        "details": {
          "fi": "Noin 12 palaa",
          "en": "About 12 slices"
        },
        "price": 48,
        "unit": {
          "fi": "kakku 12 hlö",
          "en": "cake for 12"
        },
        "minimum": 1,
        "image": "/images/catering/100.webp"
      },
      {
        "id": "kiikku-catering-101",
        "name": {
          "fi": "Torta caprese",
          "en": "Torta caprese"
        },
        "details": {
          "fi": "Caprilainen suklaa-mantelikakku, noin 12 palaa",
          "en": "Capri-style chocolate and almond cake, about 12 slices"
        },
        "price": 58,
        "unit": {
          "fi": "kakku 12 hlö",
          "en": "cake for 12"
        },
        "minimum": 1,
        "image": "/images/catering/101.webp"
      },
      {
        "id": "kiikku-catering-102",
        "name": {
          "fi": "Tiramisù juhlavuoassa",
          "en": "Tiramisù sharing tray"
        },
        "details": {
          "fi": "Kahvi-mascarponejälkiruoka, noin 12 annosta",
          "en": "Coffee and mascarpone dessert, about 12 servings"
        },
        "price": 67,
        "unit": {
          "fi": "vuoka 12 hlö",
          "en": "tray for 12"
        },
        "minimum": 1,
        "image": "/images/catering/102.webp"
      },
      {
        "id": "kiikku-catering-103",
        "name": {
          "fi": "Pistaasi-vadelmaleivos",
          "en": "Pistachio and raspberry pastry"
        },
        "details": {
          "fi": "Pistaasikreemiä ja vadelmaa",
          "en": "Pistachio cream and raspberry"
        },
        "price": 6.2,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/103.webp"
      },
      {
        "id": "kiikku-catering-104",
        "name": {
          "fi": "Sitruuna-ricottakakku",
          "en": "Lemon and ricotta cake"
        },
        "details": {
          "fi": "Noin 12 palaa",
          "en": "About 12 slices"
        },
        "price": 54,
        "unit": {
          "fi": "kakku 12 hlö",
          "en": "cake for 12"
        },
        "minimum": 1,
        "image": "/images/catering/104.webp"
      },
      {
        "id": "kiikku-catering-105",
        "name": {
          "fi": "Korvapuusti",
          "en": "Finnish cinnamon bun"
        },
        "details": {
          "fi": "Kaneli ja kardemumma",
          "en": "Cinnamon and cardamom"
        },
        "price": 3.4,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/105.webp"
      },
      {
        "id": "kiikku-catering-106",
        "name": {
          "fi": "Marjapiirakka",
          "en": "Berry pie"
        },
        "details": {
          "fi": "Kausimarjoja, noin 12 palaa",
          "en": "Seasonal berries, about 12 slices"
        },
        "price": 38,
        "unit": {
          "fi": "piiras 12 palaa",
          "en": "pie, 12 slices"
        },
        "minimum": 1,
        "image": "/images/catering/106.webp"
      },
      {
        "id": "kiikku-catering-107",
        "name": {
          "fi": "Brownie",
          "en": "Brownie"
        },
        "details": {
          "fi": "Tumma suklaa",
          "en": "Dark chocolate"
        },
        "price": 3.7,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/107.webp"
      },
      {
        "id": "kiikku-catering-108",
        "name": {
          "fi": "Cantuccini",
          "en": "Cantuccini"
        },
        "details": {
          "fi": "Mantelikeksi, 2 kpl / hlö",
          "en": "Almond biscuits, 2 per person"
        },
        "price": 2.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/108.webp"
      },
      {
        "id": "kiikku-catering-109",
        "name": {
          "fi": "Pieni makea lajitelma",
          "en": "Mini dessert selection"
        },
        "details": {
          "fi": "8 brownie-suupalaa\n6 minimarjaleivosta\n6 pientä cannoloa",
          "en": "8 brownie bites\n6 mini berry pastries\n6 mini cannoli"
        },
        "price": 52,
        "unit": {
          "fi": "20 kpl vati",
          "en": "platter of 20"
        },
        "minimum": 1,
        "image": "/images/catering/109.webp"
      }
    ]
  },
  {
    "id": "kokous-ja-kahvituspaketit",
    "name": {
      "fi": "Kokous- ja kahvituspaketit",
      "en": "Meeting and coffee packages"
    },
    "products": [
      {
        "id": "kiikku-catering-110",
        "name": {
          "fi": "Aamukokous",
          "en": "Morning meeting package"
        },
        "details": {
          "fi": "Kinkku-juustosämpylä\nKausihedelmä\nAppelsiinimehu\nKahvi tai tee",
          "en": "Ham and cheese roll\nSeasonal fruit\nOrange juice\nCoffee or tea"
        },
        "price": 16.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/110.webp"
      },
      {
        "id": "kiikku-catering-111",
        "name": {
          "fi": "Iltapäiväkahvitus",
          "en": "Afternoon coffee package"
        },
        "details": {
          "fi": "Pinaatti-fetapiiraspala\nMarjapiiraspala\nKahvi tai tee",
          "en": "Spinach and feta pie slice\nBerry pie slice\nCoffee or tea"
        },
        "price": 15.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/111.webp"
      },
      {
        "id": "kiikku-catering-112",
        "name": {
          "fi": "Peruskahvitus",
          "en": "Coffee and cinnamon bun"
        },
        "details": {
          "fi": "Korvapuusti\nKahvi tai tee",
          "en": "Finnish cinnamon bun\nCoffee or tea"
        },
        "price": 8.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/112.webp"
      },
      {
        "id": "kiikku-catering-113",
        "name": {
          "fi": "Juhlakahvitus",
          "en": "Celebration coffee package"
        },
        "details": {
          "fi": "Pala lohivoileipäkakkua\nPala mansikkakermakakkua\nKahvi tai tee",
          "en": "Slice of salmon sandwich cake\nSlice of strawberry cream cake\nCoffee or tea"
        },
        "price": 19.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/113.webp"
      },
      {
        "id": "kiikku-catering-114",
        "name": {
          "fi": "Kokouslounas",
          "en": "Meeting lunch"
        },
        "details": {
          "fi": "Valitse kermainen lohikeitto tai ruokaisa broileri-caesarsalaatti\nLeipää ja levitettä\nKahvi tai tee",
          "en": "Choose creamy salmon soup or a substantial chicken Caesar salad\nBread and spread\nCoffee or tea"
        },
        "price": 20.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/114.webp"
      },
      {
        "id": "kiikku-catering-115",
        "name": {
          "fi": "Koko päivän kokoustarjoilut",
          "en": "Full-day meeting catering"
        },
        "details": {
          "fi": "Aamu: kinkku-juustosämpylä, kahvi tai tee\nLounas: kermainen lohikeitto, ruisleipä ja voi\nIltapäivä: marjapiiraspala, kahvi tai tee",
          "en": "Morning: ham and cheese roll, coffee or tea\nLunch: creamy salmon soup, rye bread and butter\nAfternoon: berry pie slice, coffee or tea"
        },
        "price": 37.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 15,
        "image": "/images/catering/115.webp"
      },
      {
        "id": "kiikku-catering-116",
        "name": {
          "fi": "Kahvitus italialaiseen tapaan",
          "en": "Italian-style coffee package"
        },
        "details": {
          "fi": "Mozzarella-tomaattifocaccia\nPieni ricotta-pistaasicannolo\nKahvi tai tee",
          "en": "Mozzarella and tomato focaccia\nMini ricotta and pistachio cannolo\nCoffee or tea"
        },
        "price": 17.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/116.webp"
      },
      {
        "id": "kiikku-catering-117",
        "name": {
          "fi": "Pieni kokousvälipala",
          "en": "Light meeting snack"
        },
        "details": {
          "fi": "Jogurtti\nKausihedelmä\nOmenamehu",
          "en": "Yoghurt\nSeasonal fruit\nApple juice"
        },
        "price": 9.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/117.webp"
      }
    ]
  },
  {
    "id": "juomat",
    "name": {
      "fi": "Juomat",
      "en": "Drinks"
    },
    "products": [
      {
        "id": "kiikku-catering-118",
        "name": {
          "fi": "Kahvi termoksessa",
          "en": "Coffee flask"
        },
        "details": {
          "fi": "Suodatinkahvia noin 10 kuppia\nMaitoa, kaurajuomaa ja sokeria erikseen",
          "en": "Filter coffee, about 10 cups\nMilk, oat drink and sugar served separately"
        },
        "price": 25,
        "unit": {
          "fi": "10 kupin termos",
          "en": "10-cup flask"
        },
        "minimum": 1,
        "image": "/images/catering/118.webp"
      },
      {
        "id": "kiikku-catering-119",
        "name": {
          "fi": "Tee termoksessa",
          "en": "Tea flask"
        },
        "details": {
          "fi": "Kuumaa vettä noin 10 kuppia\nMusta ja vihreä tee sekä yrttihauduke valikoimana\nSitruunaa ja sokeria erikseen",
          "en": "Hot water for about 10 cups\nSelection of black tea, green tea and herbal infusions\nLemon and sugar served separately"
        },
        "price": 21,
        "unit": {
          "fi": "10 kupin termos",
          "en": "10-cup flask"
        },
        "minimum": 1,
        "image": "/images/catering/119.webp"
      },
      {
        "id": "kiikku-catering-120",
        "name": {
          "fi": "Jääkahvi",
          "en": "Iced coffee"
        },
        "details": {
          "fi": "Noin neljä lasillista",
          "en": "About four glasses"
        },
        "price": 14.9,
        "unit": {
          "fi": "1 l",
          "en": "1 L"
        },
        "minimum": 1,
        "image": "/images/catering/120.webp"
      },
      {
        "id": "kiikku-catering-121",
        "name": {
          "fi": "Appelsiinimehu",
          "en": "Orange juice"
        },
        "details": {
          "fi": "Kylmänä tarjoiltava mehu",
          "en": "Served chilled"
        },
        "price": 9.9,
        "unit": {
          "fi": "1 l",
          "en": "1 L"
        },
        "minimum": 1,
        "image": "/images/catering/121.webp"
      },
      {
        "id": "kiikku-catering-122",
        "name": {
          "fi": "Omenamehu",
          "en": "Apple juice"
        },
        "details": {
          "fi": "Kylmänä tarjoiltava mehu",
          "en": "Served chilled"
        },
        "price": 9.9,
        "unit": {
          "fi": "1 l",
          "en": "1 L"
        },
        "minimum": 1,
        "image": "/images/catering/122.webp"
      },
      {
        "id": "kiikku-catering-123",
        "name": {
          "fi": "Marjamehu",
          "en": "Berry juice"
        },
        "details": {
          "fi": "Mustaherukka tai puolukka",
          "en": "Choose blackcurrant or lingonberry"
        },
        "price": 10.9,
        "unit": {
          "fi": "1 l",
          "en": "1 L"
        },
        "minimum": 1,
        "image": "/images/catering/123.webp"
      },
      {
        "id": "kiikku-catering-124",
        "name": {
          "fi": "Talon sitruunalimonadi",
          "en": "House lemonade"
        },
        "details": {
          "fi": "Sitruuna, sokeri ja minttu",
          "en": "Lemon, sugar and mint"
        },
        "price": 12.9,
        "unit": {
          "fi": "1 l",
          "en": "1 L"
        },
        "minimum": 1,
        "image": "/images/catering/124.webp"
      },
      {
        "id": "kiikku-catering-125",
        "name": {
          "fi": "Veriappelsiinilimonadi",
          "en": "Blood orange soda"
        },
        "details": {
          "fi": "Italialaistyylinen virvoitusjuoma",
          "en": "Italian-style soft drink"
        },
        "price": 4.5,
        "unit": {
          "fi": "0,33 l",
          "en": "0.33 L"
        },
        "minimum": 6,
        "image": "/images/catering/125.webp"
      },
      {
        "id": "kiikku-catering-126",
        "name": {
          "fi": "Kivennäisvesi",
          "en": "Mineral water"
        },
        "details": {
          "fi": "Pullo",
          "en": "Bottle"
        },
        "price": 2.9,
        "unit": {
          "fi": "0,33 l",
          "en": "0.33 L"
        },
        "minimum": 6,
        "image": "/images/catering/126.webp"
      },
      {
        "id": "kiikku-catering-127",
        "name": {
          "fi": "Vesi ja sitruuna",
          "en": "Lemon water"
        },
        "details": {
          "fi": "Noin kuusi lasillista",
          "en": "About six glasses"
        },
        "price": 7.9,
        "unit": {
          "fi": "1,5 l kannu",
          "en": "1.5 L jug"
        },
        "minimum": 1,
        "image": "/images/catering/127.webp"
      },
      {
        "id": "kiikku-catering-128",
        "name": {
          "fi": "Alkoholiton kuohujuoma",
          "en": "Alcohol-free sparkling drink"
        },
        "details": {
          "fi": "Pullo",
          "en": "Bottle"
        },
        "price": 16.9,
        "unit": {
          "fi": "0,75 l",
          "en": "0.75 L"
        },
        "minimum": 1,
        "image": "/images/catering/128.webp"
      },
      {
        "id": "kiikku-catering-129",
        "name": {
          "fi": "Alkoholiton sitrus-spritz",
          "en": "Alcohol-free citrus spritz"
        },
        "details": {
          "fi": "Veriappelsiinia ja kuplavettä",
          "en": "Blood orange and sparkling water"
        },
        "price": 14.9,
        "unit": {
          "fi": "1 l",
          "en": "1 L"
        },
        "minimum": 1,
        "image": "/images/catering/129.webp"
      }
    ]
  },
  {
    "id": "astiat-ja-kalusteet",
    "name": {
      "fi": "Astiat ja kalusteet",
      "en": "Tableware and furniture"
    },
    "products": [
      {
        "id": "kiikku-catering-rental-130",
        "name": {
          "fi": "Kahvikuppi ja aluslautanen",
          "en": "Coffee cup and saucer"
        },
        "details": {
          "fi": "Yksi kahvikuppi\nYksi aluslautanen\nPesu valittavissa erikseen",
          "en": "One coffee cup\nOne saucer\nWashing available separately"
        },
        "price": 1.5,
        "unit": {
          "fi": "setti",
          "en": "set"
        },
        "minimum": 10,
        "image": "/images/catering/130.webp"
      },
      {
        "id": "kiikku-catering-rental-131",
        "name": {
          "fi": "Ruokalautanen",
          "en": "Dinner plate"
        },
        "details": {
          "fi": "Vuokra, pesu valittavissa erikseen",
          "en": "Hire item, washing available separately"
        },
        "price": 1.3,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/131.webp"
      },
      {
        "id": "kiikku-catering-rental-132",
        "name": {
          "fi": "Alkuruoka- tai jälkiruokalautanen",
          "en": "Starter or dessert plate"
        },
        "details": {
          "fi": "Vuokra, pesu valittavissa erikseen",
          "en": "Hire item, washing available separately"
        },
        "price": 1.1,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/132.webp"
      },
      {
        "id": "kiikku-catering-rental-133",
        "name": {
          "fi": "Veitsi ja haarukka",
          "en": "Knife and fork"
        },
        "details": {
          "fi": "Yksi ruokaveitsi\nYksi ruokahaarukka\nPesu valittavissa erikseen",
          "en": "One dinner knife\nOne dinner fork\nWashing available separately"
        },
        "price": 1.4,
        "unit": {
          "fi": "pari",
          "en": "pair"
        },
        "minimum": 10,
        "image": "/images/catering/133.webp"
      },
      {
        "id": "kiikku-catering-rental-134",
        "name": {
          "fi": "Jälkiruokalusikka",
          "en": "Dessert spoon"
        },
        "details": {
          "fi": "Vuokra, pesu valittavissa erikseen",
          "en": "Hire item, washing available separately"
        },
        "price": 0.7,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/134.webp"
      },
      {
        "id": "kiikku-catering-rental-135",
        "name": {
          "fi": "Vesilasi",
          "en": "Water glass"
        },
        "details": {
          "fi": "Vuokra, pesu valittavissa erikseen",
          "en": "Hire item, washing available separately"
        },
        "price": 0.9,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/135.webp"
      },
      {
        "id": "kiikku-catering-rental-136",
        "name": {
          "fi": "Viinilasi",
          "en": "Wine glass"
        },
        "details": {
          "fi": "Vuokra, pesu valittavissa erikseen",
          "en": "Hire item, washing available separately"
        },
        "price": 1.3,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/136.webp"
      },
      {
        "id": "kiikku-catering-rental-137",
        "name": {
          "fi": "Kuohuviinilasi",
          "en": "Champagne flute"
        },
        "details": {
          "fi": "Vuokra, pesu valittavissa erikseen",
          "en": "Hire item, washing available separately"
        },
        "price": 1.3,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 10,
        "image": "/images/catering/137.webp"
      },
      {
        "id": "kiikku-catering-rental-138",
        "name": {
          "fi": "Kahviastiasto",
          "en": "Coffee tableware set"
        },
        "details": {
          "fi": "Kahvikuppi ja aluslautanen\nKakkulautanen\nKahvilusikka",
          "en": "Coffee cup and saucer\nCake plate\nTeaspoon"
        },
        "price": 3.5,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/138.webp"
      },
      {
        "id": "kiikku-catering-rental-139",
        "name": {
          "fi": "Ruokailuastiasto",
          "en": "Dinner tableware set"
        },
        "details": {
          "fi": "Ruokalautanen\nRuokaveitsi ja -haarukka\nVesilasi",
          "en": "Dinner plate\nDinner knife and fork\nWater glass"
        },
        "price": 4.2,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/139.webp"
      },
      {
        "id": "kiikku-catering-rental-140",
        "name": {
          "fi": "Juhla-astiasto",
          "en": "Celebration tableware set"
        },
        "details": {
          "fi": "Alkuruoka-, pääruoka- ja jälkiruokalautanen\nRuokaveitsi ja -haarukka sekä jälkiruokalusikka\nVesilasi ja viinilasi",
          "en": "Starter, dinner and dessert plates\nDinner knife, fork and dessert spoon\nWater glass and wine glass"
        },
        "price": 7.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/140.webp"
      },
      {
        "id": "kiikku-catering-rental-141",
        "name": {
          "fi": "Tarjoiluvati ja ottimet",
          "en": "Serving platter and utensils"
        },
        "details": {
          "fi": "Yksi tarjoiluvati\nYhdet tarjoiluottimet",
          "en": "One serving platter\nOne set of serving utensils"
        },
        "price": 8,
        "unit": {
          "fi": "setti",
          "en": "set"
        },
        "minimum": 1,
        "image": "/images/catering/141.webp"
      },
      {
        "id": "kiikku-catering-rental-142",
        "name": {
          "fi": "Lämpöhaude",
          "en": "Chafing dish"
        },
        "details": {
          "fi": "Vuokra, yksi tarjoiluastia",
          "en": "Hire item, one serving pan"
        },
        "price": 28,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 1,
        "image": "/images/catering/142.webp"
      },
      {
        "id": "kiikku-catering-rental-143",
        "name": {
          "fi": "Pöytäliina",
          "en": "Tablecloth"
        },
        "details": {
          "fi": "Vuokra, yksi vakiokoko",
          "en": "Hire item, one standard size"
        },
        "price": 12,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 1,
        "image": "/images/catering/143.webp"
      },
      {
        "id": "kiikku-catering-rental-144",
        "name": {
          "fi": "Pystypöytä",
          "en": "Standing cocktail table"
        },
        "details": {
          "fi": "Vuokra, liina erikseen",
          "en": "Hire item, tablecloth available separately"
        },
        "price": 25,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 1,
        "image": "/images/catering/144.webp"
      },
      {
        "id": "kiikku-catering-rental-145",
        "name": {
          "fi": "Taittopöytä",
          "en": "Folding table"
        },
        "details": {
          "fi": "Vuokra, noin 180 cm",
          "en": "Hire item, about 180 cm"
        },
        "price": 22,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 1,
        "image": "/images/catering/145.webp"
      },
      {
        "id": "kiikku-catering-rental-146",
        "name": {
          "fi": "Taittotuoli",
          "en": "Folding chair"
        },
        "details": {
          "fi": "Vuokra",
          "en": "Hire item"
        },
        "price": 6,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 5,
        "image": "/images/catering/146.webp"
      }
    ]
  },
  {
    "id": "kuljetus-ja-lisapalvelut",
    "name": {
      "fi": "Kuljetus ja lisäpalvelut",
      "en": "Delivery and extra services"
    },
    "products": [
      {
        "id": "kiikku-catering-delivery-0-5",
        "name": {
          "fi": "Kuljetus 0–5 km",
          "en": "Delivery 0–5 km"
        },
        "details": {
          "fi": "Toimitus yhteen osoitteeseen",
          "en": "Delivery to one address"
        },
        "price": 20,
        "unit": {
          "fi": "toimitus",
          "en": "delivery"
        },
        "minimum": 1,
        "image": "/images/catering/delivery-van.webp",
        "distance": "0–5 km"
      },
      {
        "id": "kiikku-catering-delivery-5-10",
        "name": {
          "fi": "Kuljetus yli 5–10 km",
          "en": "Delivery over 5 km and up to 10 km"
        },
        "details": {
          "fi": "Toimitus yhteen osoitteeseen",
          "en": "Delivery to one address"
        },
        "price": 30,
        "unit": {
          "fi": "toimitus",
          "en": "delivery"
        },
        "minimum": 1,
        "image": "/images/catering/delivery-van.webp",
        "distance": ">5–10 km"
      },
      {
        "id": "kiikku-catering-delivery-10-20",
        "name": {
          "fi": "Kuljetus yli 10–20 km",
          "en": "Delivery over 10 km and up to 20 km"
        },
        "details": {
          "fi": "Toimitus yhteen osoitteeseen",
          "en": "Delivery to one address"
        },
        "price": 40,
        "unit": {
          "fi": "toimitus",
          "en": "delivery"
        },
        "minimum": 1,
        "image": "/images/catering/delivery-van.webp",
        "distance": ">10–20 km"
      },
      {
        "id": "kiikku-catering-delivery-20-plus",
        "name": {
          "fi": "Kuljetus yli 20 km",
          "en": "Delivery over 20 km"
        },
        "details": {
          "fi": "Tarjouspyyntö",
          "en": "Price on request"
        },
        "price": null,
        "unit": {
          "fi": "toimitus",
          "en": "delivery"
        },
        "minimum": 1,
        "image": "/images/catering/delivery-van.webp",
        "distance": ">20 km"
      },
      {
        "id": "kiikku-catering-tableware-wash",
        "name": {
          "fi": "Astioiden pesupalvelu",
          "en": "Tableware washing"
        },
        "details": {
          "fi": "Yksi ruokailu- tai kahviastiasto",
          "en": "One dinner or coffee tableware set"
        },
        "price": 2.9,
        "unit": {
          "fi": "hlö",
          "en": "person"
        },
        "minimum": 10,
        "image": "/images/catering/151.webp"
      },
      {
        "id": "kiikku-catering-tableware-return",
        "name": {
          "fi": "Vuokra-astioiden palautusnouto",
          "en": "Collection of hired tableware"
        },
        "details": {
          "fi": "Hinta-arvio enintään 5 km:n noudolle",
          "en": "Estimated price for collection within 5 km"
        },
        "price": 20,
        "unit": {
          "fi": "nouto",
          "en": "collection"
        },
        "minimum": 1,
        "image": "/images/catering/152.webp"
      },
      {
        "id": "kiikku-catering-service-153",
        "name": {
          "fi": "Buffetpöydän esillepano",
          "en": "Buffet setup"
        },
        "details": {
          "fi": "Enintään 50 hengelle, tarjoilupöytä valmiina tilaajalta",
          "en": "Up to 50 guests. Customer supplies the serving table."
        },
        "price": 65,
        "unit": {
          "fi": "tilaisuus",
          "en": "event"
        },
        "minimum": 1,
        "image": "/images/catering/153.webp"
      },
      {
        "id": "kiikku-catering-service-154",
        "name": {
          "fi": "Tarjoilija tilaisuuteen",
          "en": "Event server"
        },
        "details": {
          "fi": "Yhden tarjoilijan tuntihinta",
          "en": "Hourly price for one server"
        },
        "price": 52,
        "unit": {
          "fi": "tunti",
          "en": "hour"
        },
        "minimum": 3,
        "image": "/images/catering/154.webp"
      },
      {
        "id": "kiikku-catering-service-155",
        "name": {
          "fi": "Kattauspalvelu",
          "en": "Table setting service"
        },
        "details": {
          "fi": "Yhden työntekijän tuntihinta",
          "en": "Hourly price for one member of staff"
        },
        "price": 49,
        "unit": {
          "fi": "tunti",
          "en": "hour"
        },
        "minimum": 2,
        "image": "/images/catering/155.webp"
      },
      {
        "id": "kiikku-catering-service-156",
        "name": {
          "fi": "Juhlapaikan purku",
          "en": "Event venue clear-down"
        },
        "details": {
          "fi": "Yhden työntekijän tuntihinta",
          "en": "Hourly price for one member of staff"
        },
        "price": 49,
        "unit": {
          "fi": "kpl",
          "en": "item"
        },
        "minimum": 2,
        "image": "/images/catering/156.webp"
      }
    ]
  }
];
