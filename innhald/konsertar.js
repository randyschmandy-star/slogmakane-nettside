/*
  KONSERTAR
  ---------
  Legg til ein konsert ved å kopiere ei blokk frå { til }, og byte ut teksten.
  Rekkjefølgja spelar inga rolle. Sida sorterer sjølv, og flyttar konsertar
  som er over til «Tidlegare konsertar».

  dato       ÅÅÅÅ-MM-DD, til dømes "2027-03-13".
             For gamle konsertar utan kjend dag held det med "2019-07" eller "2019".
  datotekst  det som skal stå i staden for datoen, til dømes "2.–4. juni" (kan utelatast)
  tid        "20.00" (kan utelatast)
  tittel     namnet på konserten
  stad, by   lokalet og staden
  billettar  namnet på billettenesta, til dømes "TicketCo", "Tikkio" eller "Billetto"
  lenke      adressa til billettsida. Då kjem det ein knapp i staden for status
  status     "Billettar kjem", "Utselt" eller "Gratis"

  Når billettane er klare: fjern status, og legg inn billettar og lenke, slik:
    billettar: "TicketCo",
    lenke: "https://...",

  Hugs komma etter kvar linje og etter kvar blokk.
*/
window.KONSERTAR = [
  {
    dato: "2027-03-13",
    tittel: "St. Patrick’s Day",
    stad: "På Kaien",
    by: "Sæveland",
    status: "Billettar kjem"
  },
  {
    dato: "2027-10-23",
    tittel: "Nærbøhallen",
    by: "Nærbø",
    status: "Billettar kjem"
  },

  // Tidlegare konsertar, henta frå Facebook-sida til koret og frå søk på nettet
  { dato: "2026-10-03", tittel: "Oktoberfest med Jojo", stad: "På Kaien", by: "Sæveland" },
  { dato: "2026-09-05", tittel: "Tedans med Ramsalt", by: "Åkrehamn" },
  { dato: "2026-08-01", tittel: "Fiskeridagane", stad: "Storateltet", by: "Åkrehamn" },
  { dato: "2026-07-18", datotekst: "16.–18. juli", tittel: "Vikedal Roots Music Festival", by: "Vikedal" },
  { dato: "2026-07-04", tittel: "Skudefestivalen med Busserulls Jubalon Orkester", by: "Skudeneshavn" },
  { dato: "2026-05-29", tittel: "Kopervik Festival", by: "Kopervik" },
  { dato: "2026-04-11", tittel: "BlygeHarry", by: "Stavanger" },
  { dato: "2026-03-14", tittel: "St. Patrick’s Day", stad: "På Kaien", by: "Sæveland" },

  { dato: "2025-12-26", tittel: "Slogmåkane x Hagen, 2. juledag", stad: "Ovenpaa", by: "Kopervik" },
  { dato: "2025-11-22", tittel: "Havn Hotell", by: "Skudeneshavn" },
  { dato: "2025-09", tittel: "Kanaldagane" },
  { dato: "2025-08-02", tittel: "Fiskeridagane", by: "Åkrehamn" },
  { dato: "2025-07-05", tittel: "Skudefestivalen med Good Foot", by: "Skudeneshavn" },
  { dato: "2025-05-24", tittel: "Holmen Brygge", by: "Skudeneshavn" },
  { dato: "2025-03-15", tittel: "St. Patrick’s Day", stad: "På Kaien", by: "Sæveland" },

  { dato: "2024-12-07", tittel: "Slogmåkane syng jula inn", stad: "UlvUlv Scene", by: "Åkrehamn" },
  { dato: "2024-07-26", tittel: "Slogmåkane på kaikanten", stad: "Quality Hotel Maritim", by: "Haugesund" },
  { dato: "2024-07-06", tittel: "Skudefestivalen med Good Foot", by: "Skudeneshavn" },
  { dato: "2024-03-16", tittel: "St. Patrick’s Day", stad: "På Kaien", by: "Sæveland" },

  { dato: "2023-11-18", tittel: "Ettermiddagskonsert", stad: "Holmen Brygge", by: "Skudeneshavn" },
  { dato: "2023-11-04", tittel: "Konsert med Bergen Shantykor", stad: "Åsane kulturhus", by: "Bergen" },
  { dato: "2023-10-21", tittel: "Oktoberfest", stad: "Kulleseidkanalen", by: "Bømlo" },
  { dato: "2023-07-01", tittel: "Skudefestivalen med Capt. Kane & Big Trouble", by: "Skudeneshavn" },
  { dato: "2023-06-10", tittel: "Olaskjeret", by: "Austevoll" },
  { dato: "2023-06", datotekst: "2.–4. juni", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2023", tittel: "Fiskeridagane", by: "Åkrehamn" },

  { dato: "2022-12-10", tittel: "Heilaftan med Munor", stad: "Staalehuset", by: "Haugesund" },
  { dato: "2022-12-09", tittel: "Heilaftan med Munor", stad: "Tysværtunet", by: "Aksdal" },
  { dato: "2022-07-02", tittel: "Skudefestivalen med Kvednabekkjers", by: "Skudeneshavn" },
  { dato: "2022-07-01", tittel: "Quality Hotel Maritim", by: "Haugesund" },
  { dato: "2022-06", datotekst: "3.–5. juni", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2022-03-18", tittel: "St. Patrick’s Day", stad: "På Kaien", by: "Sæveland" },

  { dato: "2021-11-27", tittel: "Julekonsert og julegrantenning", stad: "Åkraparken", by: "Åkrehamn" },
  { dato: "2021-10-23", tittel: "Kulturnatt", stad: "Karmsund folkemuseum", by: "Haugesund" },
  { dato: "2021-10-23", tittel: "Holmen Brygge", by: "Skudeneshavn" },
  { dato: "2021-10-22", tittel: "Holmen Brygge", by: "Skudeneshavn" },
  { dato: "2021-05-29", tittel: "Bakgardsteltet", stad: "To Glass", by: "Haugesund" },
  { dato: "2021-03-06", tittel: "(Almost) live in Kraków", stad: "strøymekonsert" },

  { dato: "2020-06-20", tittel: "Familiekonsert i parken", by: "Åkrehamn" },

  { dato: "2019-11-01", tittel: "Irsk kulturell kosekveld", stad: "Norheim kulturhus", by: "Karmøy" },
  { dato: "2019-08-23", tittel: "Noregspremiere og gratiskonsert", stad: "Edda kino", by: "Haugesund" },
  { dato: "2019-08-03", tittel: "Fiskeridagane", stad: "Storateltet", by: "Åkrehamn" },
  { dato: "2019-07", datotekst: "4.–7. juli", tittel: "Skudefestivalen", by: "Skudeneshavn" },
  { dato: "2019-02", datotekst: "21.–24. feb", tittel: "Shanties", by: "Kraków, Polen" },
  { dato: "2019-01-11", tittel: "Saarang", by: "Chennai, India" },

  { dato: "2018-10-06", tittel: "Maritim Fjordhotell", by: "Flekkefjord" },
  { dato: "2018-06-01", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2018-04-21", tittel: "Gamla Verkstad" },

  { dato: "2017-08", tittel: "Fiskeridagane", by: "Åkrehamn" },
  { dato: "2017-07-01", tittel: "Skudefestivalen", by: "Skudeneshavn" },
  { dato: "2017-06", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2017-02-25", tittel: "Shanties", stad: "Kijów.Centrum", by: "Kraków, Polen" },
  { dato: "2017-02-24", tittel: "Shanties", stad: "Klub Żaczek", by: "Kraków, Polen" },
  { dato: "2017-01-29", tittel: "Heilt på grenså te allsang!", stad: "Karmøy kulturhus", by: "Åkrehamn" },

  { dato: "2016-11-05", tittel: "I levande LIVE!", stad: "Old River Saloon", by: "Etne" },
  { dato: "2016-08-06", tittel: "Fiskeridagane", by: "Åkrehamn" },
  { dato: "2016-02-28", datotekst: "februar", tittel: "Shanties, fire konsertar", by: "Kraków, Polen" },
  { dato: "2016-02-23", tittel: "Gratiskonsert", stad: "Karmøy kino", by: "Karmøy" },

  { dato: "2015-11-27", tittel: "Finalen i Norske Talenter", stad: "TV 2" },

  { dato: "2014-08-02", tittel: "Jubileumskonsert" },
  { dato: "2014-08-01", tittel: "Konsert med Slogmåkane" },
  { dato: "2014-07-05", tittel: "Skudefestivalen", stad: "Andy’s Garden", by: "Skudeneshavn" },
  { dato: "2014-06-08", tittel: "Siradagane" },
  { dato: "2014-05-09", tittel: "Jubileumskonsert", stad: "Karmøy kulturhus", by: "Åkrehamn" },

  { dato: "2012", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2009", tittel: "Shantyfestivalen Bie Daip", by: "Appingedam, Nederland" },
  { dato: "2008", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2007", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2006", tittel: "Langesund International Shanty Festival", by: "Langesund" },
  { dato: "2004", tittel: "Fiskeridagane, der det heile byrja", by: "Åkrehamn" }
];
