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
      "slike/gym-komplet-privezak.jpg",
      "slike/metalni-disk-2.jpg"
    ],
    varijante: [
      { naziv: "Metalni disk", cena: 350, slika: "slike/disk-metal.jpg" },
      { naziv: "Metalni disk 2", cena: 350, slika: "slike/metalni-disk-2.jpg" },
      { naziv: "Srebrna bučica", cena: 350, slika: "slike/srebrna-bucica.jpg" },
      { naziv: "Disk, girja i bučice", cena: 450, slika: "slike/gym-komplet-privezak.jpg" }
    ]
  },
  {
    id: "gym-rat",
    naziv: "Privezak Gym Rat",
    kategorija: "privesci",
    cena: 350,
    poKomadu: true,
    sakrijCenuVarijanti: true,
    slika: "slike/gym-rat.jpg",
    slike: [
      "slike/gym-rat.jpg",
      "slike/5-built-different.jpg",
      "slike/4-beast-mode.jpg",
      "slike/3-no-rep-no-peace.jpg",
      "slike/2-lift-heavy.jpg",
      "slike/1-train-eat-sleep-repeat.jpg"
    ],
    varijante: [
      { naziv: "Gym Rat", cena: 350, poKomadu: true, slika: "slike/gym-rat.jpg" },
      { naziv: "Built Different", cena: 350, poKomadu: true, slika: "slike/5-built-different.jpg" },
      { naziv: "Beast Mode", cena: 350, poKomadu: true, slika: "slike/4-beast-mode.jpg" },
      { naziv: "No Rep No Peace", cena: 350, poKomadu: true, slika: "slike/3-no-rep-no-peace.jpg" },
      { naziv: "Lift Heavy", cena: 350, poKomadu: true, slika: "slike/2-lift-heavy.jpg" },
      { naziv: "Train Eat Sleep Repeat", cena: 350, poKomadu: true, slika: "slike/1-train-eat-sleep-repeat.jpg" }
    ]
  },
  { id: "bucice", naziv: "Privezak dve bučice", kategorija: "privesci", cena: 350, slika: "slike/bucice.jpg" },
  { id: "disk-bucica", naziv: "Privezak disk i bučica", kategorija: "privesci", cena: 350, slika: "slike/disk-bucica.jpg" },
  {
    id: "medaljon-1",
    naziv: '2D privesci "No Pain No Gain"',
    kategorija: "privesci",
    cena: 300,
    poKomadu: true,
    slika: "slike/medaljon-1.jpg",
    slike: [
      "slike/medaljon-1.jpg",
      "slike/1-metalni-no-pain-no-gain-krug.jpg",
      "slike/2-metalni-no-pain-no-gain-dog-tag.jpg",
      "slike/3-no-pain-no-gain-staklo-pesnica.jpg"
    ]
  },
  { id: "medaljon-2", naziv: "2D metalni privezak", kategorija: "privesci", cena: 300, slika: "slike/medaljon-2.jpg" },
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
  { id: "srce", naziv: "Zlatni privezak srce sa tegom", kategorija: "privesci", cena: 350, slika: "slike/srce.jpg" },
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
  {
    id: "silueta",
    naziv: "Gumeni privesci",
    kategorija: "privesci",
    cena: 300,
    poKomadu: true,
    slika: "slike/silueta.jpg",
    slike: [
      "slike/silueta.jpg",
      "slike/15-plava-sipka.jpg",
      "slike/14-bucica-30.jpg",
      "slike/13-saka-pesnica.jpg",
      "slike/12-bucica-braon.jpg",
      "slike/11-kg-girja.jpg",
      "slike/10-sandoval.jpg",
      "slike/09-rogue-disk.jpg",
      "slike/08-giving-up-is-not-an-option.jpg",
      "slike/07-try-jesus-not-me.jpg",
      "slike/06-love-your-body.jpg",
      "slike/02-superman-bodibilder.jpg",
      "slike/03-whey.jpg",
      "slike/04-no-days-off.jpg",
      "slike/05-diskovi.jpg"
    ]
  },
  {
    id: "girje",
    naziv: "Privezak rusko zvono",
    kategorija: "privesci",
    cena: 350,
    poKomadu: true,
    slika: "slike/girje.jpg",
    boje: [
      { naziv: "Tamnoplava", kod: "#1e3a8a", slika: "slike/girje.jpg" },
      { naziv: "Ljubičasta", kod: "#7e22ce", slika: "slike/girje.jpg" },
      { naziv: "Crna", kod: "#1f232a", slika: "slike/girje.jpg" },
      { naziv: "Žuta", kod: "#eab308", slika: "slike/girje.jpg" },
      { naziv: "Zelena", kod: "#16a34a", slika: "slike/girje.jpg" },
      { naziv: "Crvena", kod: "#dc2626", slika: "slike/girje.jpg" },
      { naziv: "Svijetloplava", kod: "#2563eb", slika: "slike/girje.jpg" }
    ]
  },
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
  {
    id: "sejker",
    naziv: "Privezak šejker u boji",
    kategorija: "privesci",
    cena: 350,
    poKomadu: true,
    slika: "slike/sejker.jpg",
    boje: [
      { naziv: "Crvena", kod: "#dc2626", slika: "slike/sejker.jpg" },
      { naziv: "Zelena", kod: "#16a34a", slika: "slike/sejker.jpg" },
      { naziv: "Žuta", kod: "#eab308", slika: "slike/sejker.jpg" },
      { naziv: "Narandžasta", kod: "#f97316", slika: "slike/sejker.jpg" },
      { naziv: "Crna", kod: "#1f232a", slika: "slike/sejker.jpg" },
      { naziv: "Tamnoplava", kod: "#1e3a8a", slika: "slike/sejker.jpg" },
      { naziv: "Roze", kod: "#ec4899", slika: "slike/sejker.jpg" },
      { naziv: "Ljubičasta", kod: "#7e22ce", slika: "slike/sejker.jpg" }
    ]
  },
  {
    id: "disk-45",
    naziv: "Gumeni Fitness tegovi",
    kategorija: "privesci",
    cena: 350,
    poKomadu: true,
    slika: "slike/1-fitness-tegovi-gumeni.jpg",
    boje: [
      { naziv: "Crna", kod: "#1f232a", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Ljubičasta", kod: "#7e22ce", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Crvena", kod: "#dc2626", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Žuta", kod: "#eab308", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Tamnoplava", kod: "#1e3a8a", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Zelena", kod: "#16a34a", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Narandžasta", kod: "#f97316", slika: "slike/1-fitness-tegovi-gumeni.jpg" },
      { naziv: "Roze", kod: "#ec4899", slika: "slike/1-fitness-tegovi-gumeni.jpg" }
    ]
  },
  {
    id: "dumbbell-keychain",
    naziv: "Dumbbell Keychain",
    kategorija: "privesci",
    cena: 350,
    poKomadu: true,
    slika: "slike/4-bucica-srebrna.jpg",
    slike: [
      "slike/4-bucica-srebrna.jpg",
      "slike/3-bucica-crna.jpg",
      "slike/2-bucica-zlatna.jpg"
    ],
    boje: [
      { naziv: "Srebrna", kod: "#d1d5db", slika: "slike/4-bucica-srebrna.jpg" },
      { naziv: "Crna", kod: "#1f232a", slika: "slike/3-bucica-crna.jpg" },
      { naziv: "Zlatna", kod: "#eab308", slika: "slike/2-bucica-zlatna.jpg" }
    ]
  },
  { id: "magnezijum-kocka", naziv: "Blok kreda", kategorija: "magnezijum", cena: 300, slika: "slike/magnezijum-kocka.jpg" },
  { id: "magnezijum-lopta", naziv: "Mrežica sa magnezijumom", kategorija: "magnezijum", cena: 600, slika: "slike/magnezijum-lopta.jpg" },
  { id: "magnezijum-tecni", naziv: "Tečna kreda 100 ml", kategorija: "magnezijum", cena: 500, slika: "slike/magnezijum-tecni.jpg" },
  { id: "tecna-kreda-250", naziv: "Tečna kreda 250 ml", kategorija: "magnezijum", cena: 900, slika: "slike/magnezijum-tecni.jpg" },
];
