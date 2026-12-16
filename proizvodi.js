// PROIZVODI I CENE
// Da upišete cenu, zamenite null brojem u dinarima, npr. cena: 450
// Dok je null, na sajtu piše "Cena na upit".
// Novi proizvod: dodajte sliku u folder "slike" i kopirajte jedan red.
const PROIZVODI = [
  {
    id: "klupa",
    naziv: "Mini bench press klupa",
    kategorija: "mini",
    cena: 3500,
    slika: "slike/klupa.jpg",
    varijante: [
      { naziv: "Samo klupa", cena: 3500, slika: "slike/klupa.jpg" },
      { naziv: "Klupa + metalni tegovi i šipka", cena: 5000, slika: "slike/klupa.jpg" }
    ]
  },
  {
    id: "stalak",
    naziv: "Squat rack",
    kategorija: "mini",
    cena: 3500,
    slika: "slike/stalak.jpg",
    varijante: [
      { naziv: "Bez tegova", cena: 3500, slika: "slike/stalak.jpg" },
      { naziv: "Sa metalnim tegovima", cena: 5000, slika: "slike/stalak.jpg" }
    ]
  },
  {
    id: "sipka-stalak",
    naziv: "Plastični squat rack sa plastičnim tegovima kao držač olovaka",
    kategorija: "mini",
    cena: 600,
    slika: "slike/sipka-stalak.jpeg"
  },
  {
    id: "sipka-logo",
    naziv: "Mini šipka na Mini Gym postolju",
    kategorija: "mini",
    cena: 2500,
    slika: "slike/sipka-logo.jpeg"
  },
  {
    id: "poklon",
    naziv: "Mini bench set sa gravurom po želji",
    kategorija: "mini",
    cena: 6000,
    slika: "slike/poklon.jpeg",
    gravura: true,
    boje: [
      { naziv: "Zlatna (žuta) pločica", kod: "#eab308", slika: "slike/poklon.jpeg" },
      { naziv: "Siva pločica", kod: "#9aa3af", slika: "slike/poklon.jpeg" }
    ]
  },
  {
    id: "tegovi-crni",
    naziv: "Mini barbell",
    kategorija: "mini",
    cena: 2500,
    slika: "slike/tegovi-crni.jpeg",
    slike: [
      "slike/tegovi-crni.jpeg",
      "slike/tegovi-crni-2.jpeg"
    ]
  },
  {
    id: "tegovi-boja",
    naziv: "Gumeni podmetači za čaše",
    kategorija: "mini",
    cena: 150,
    poKomadu: true,
    slika: "slike/tegovi-boja.jpg",
    boje: [
      { naziv: "Višebojno (osnovna)", kod: "#d61f2c", slika: "slike/tegovi-boja.jpg" },
      { naziv: "Crvena", kod: "#d92626", slika: "slike/tegovi-boja.jpg" },
      { naziv: "Plava", kod: "#1d5fd6", slika: "slike/tegovi-boja.jpg" },
      { naziv: "Žuta", kod: "#eab308", slika: "slike/tegovi-boja.jpg" },
      { naziv: "Zelena", kod: "#1e8e3e", slika: "slike/tegovi-boja.jpg" }
    ]
  },
  { id: "tegovi-roze", naziv: "Plastični podmetači za čaše sa postoljem", kategorija: "mini", cena: 600, slika: "slike/tegovi-roze.jpg" },
  { id: "gym-plocica", naziv: "Privezak GYM pločica", kategorija: "privesci", cena: 350, slika: "slike/gym-plocica.jpg" },
  { id: "dizac", naziv: "Privezak dizač sa šipkom", kategorija: "privesci", cena: 350, slika: "slike/dizac.jpg" },
  { id: "bodibilder", naziv: "Privezak bodibilder", kategorija: "privesci", cena: 350, slika: "slike/bodibilder.jpg" },
  { id: "saka", naziv: "Privezak šaka sa tegom", kategorija: "privesci", cena: 350, slika: "slike/saka.jpg" },
  { id: "strongest", naziv: "Privezak „I’m the strongest“", kategorija: "privesci", cena: 350, slika: "slike/strongest.jpg" },
  {
    id: "disk-metal",
    naziv: "Privezak metalni disk",
    kategorija: "privesci",
    cena: 350,
    slika: "slike/disk-metal.jpg",
    slike: [
      "slike/disk-metal.jpg",
      "slike/srebrna-bucica.jpg",
      "slike/gym-komplet-privezak.jpg"
    ],
    varijante: [
      { naziv: "Metalni disk", cena: 350, slika: "slike/disk-metal.jpg" },
      { naziv: "Srebrna bučica", cena: 350, slika: "slike/srebrna-bucica.jpg" },
      { naziv: "Disk, girja i bučice", cena: 450, slika: "slike/gym-komplet-privezak.jpg" }
    ]
  },
  { id: "gym-rat", naziv: "Privezak Gym Rat", kategorija: "privesci", cena: null, slika: "slike/gym-rat.jpg" },
  { id: "bucice", naziv: "Privezak dve bučice", kategorija: "privesci", cena: 350, slika: "slike/bucice.jpg" },
  { id: "disk-bucica", naziv: "Privezak disk i bučica", kategorija: "privesci", cena: 350, slika: "slike/disk-bucica.jpg" },
  { id: "medaljon-1", naziv: "Medaljon „No pain“ sa dizačem", kategorija: "privesci", cena: null, slika: "slike/medaljon-1.jpg" },
  { id: "medaljon-2", naziv: "2D Medaljon „No pain no gain“", kategorija: "privesci", cena: 300, slika: "slike/medaljon-2.jpg" },
  {
    id: "disk-sejker",
    naziv: "Gym Keychain Set",
    kategorija: "privesci",
    cena: 1000,
    poKomadu: true,
    slika: "slike/keychain-crveni.jpeg",
    boje: [
      { naziv: "Crvena", kod: "#d92626", slika: "slike/keychain-crveni.jpeg" },
      { naziv: "Crna", kod: "#1f232a", slika: "slike/keychain-crni.jpeg" },
      { naziv: "Plava", kod: "#1d5fd6", slika: "slike/keychain-plavi.jpeg" },
      { naziv: "Zelena", kod: "#1e8e3e", slika: "slike/keychain-zeleni.jpeg" },
      { naziv: "Ljubičasta", kod: "#7e3af2", slika: "slike/keychain-ljubicasti.jpeg" },
      { naziv: "Žuta", kod: "#eab308", slika: "slike/keychain-zuti.jpeg" }
    ]
  },
  { id: "srce", naziv: "Zlatni privezak srce sa tegom", kategorija: "privesci", cena: null, slika: "slike/srce.jpg" },
  {
    id: "girja-teg",
    naziv: "DUMBBELL and KETTLEBELL KEYCHAIN",
    kategorija: "privesci",
    cena: null,
    slika: "slike/girja-teg-dugine.jpg",
    boje: [
      { naziv: "Dugine boje", kod: "#ec4899", slika: "slike/girja-teg-dugine.jpg" },
      { naziv: "Srebrna", kod: "#d1d5db", slika: "slike/girja-teg-srebrni.jpg" },
      { naziv: "Tamno srebrna", kod: "#4b5563", slika: "slike/girja-teg-tamni.jpg" },
      { naziv: "Zlatna", kod: "#eab308", slika: "slike/girja-teg-zlatni.jpg" }
    ]
  },
  {
    id: "hex",
    naziv: "5KG dumbbell keychan",
    kategorija: "privesci",
    cena: 400,
    slika: "slike/hex.jpg"
  },
  { id: "strong-beautiful", naziv: "Privezak „Strong is beautiful“", kategorija: "privesci", cena: 350, slika: "slike/strong-beautiful.jpg" },
  { id: "silueta", naziv: "Privezak silueta vežbačice", kategorija: "privesci", cena: null, slika: "slike/silueta.jpg" },
  { id: "girje", naziv: "Privezak girja u boji", kategorija: "privesci", cena: null, slika: "slike/girje.jpg" },
  {
    id: "bucice-boja",
    naziv: "Gumene bučice",
    kategorija: "privesci",
    cena: 350,
    poKomadu: true,
    slika: "slike/gumene-bucice-boje.jpg",
    boje: [
      { naziv: "Žuta", kod: "#eab308", slika: "slike/gumene-bucice-boje.jpg" },
      { naziv: "Zelena", kod: "#1e8e3e", slika: "slike/gumene-bucice-boje.jpg" },
      { naziv: "Plava", kod: "#1d5fd6", slika: "slike/gumene-bucice-boje.jpg" },
      { naziv: "Crna", kod: "#1f232a", slika: "slike/gumene-bucice-boje.jpg" },
      { naziv: "Narandžasta", kod: "#f97316", slika: "slike/gumene-bucice-boje.jpg" },
      { naziv: "Crvena", kod: "#d92626", slika: "slike/gumene-bucice-boje.jpg" }
    ]
  },
  { id: "sejker", naziv: "Privezak šejker u boji", kategorija: "privesci", cena: null, slika: "slike/sejker.jpg" },
  { id: "disk-45", naziv: "Privezak disk 45 LB", kategorija: "privesci", cena: null, slika: "slike/disk-45.jpg" },
  { id: "magnezijum-kocka", naziv: "Blok kreda", kategorija: "magnezijum", cena: 300, slika: "slike/magnezijum-kocka.jpg" },
  { id: "magnezijum-lopta", naziv: "Mrežica sa magnezijumom", kategorija: "magnezijum", cena: 600, slika: "slike/magnezijum-lopta.jpg" },
  { id: "magnezijum-tecni", naziv: "Tečna kreda 100 ml", kategorija: "magnezijum", cena: 500, slika: "slike/magnezijum-tecni.jpg" },
  { id: "tecna-kreda-250", naziv: "Tečna kreda 250 ml", kategorija: "magnezijum", cena: 900, slika: "slike/magnezijum-tecni.jpg" },
];
