/* MANDATE — 2025 baseline data for 196 countries.
   Country figures are 2025 estimates or projections: IMF World Economic Outlook,
   UN World Population Prospects, and defence-budget / active-personnel estimates in the SIPRI / IISS style.
   Leaders and "2025 situation" notes reflect the calendar year 2025. Gameplay is fictional. */
(function (root) {
  'use strict';

  const countries = [
    // North America
    {
      id: "ATG", m: "028", iso: "AG", name: "Antigua and Barbuda", short: "Antigua & Barbuda", adj: "Antiguan", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Gaston Browne", role: "Prime Minister",
      pop: 0.1, gdp: 2.27, growth: 3, def: 0.03, troops: 0.2, stability: 82,
      blocs: [],
      fact: "Antigua and Barbuda's tourism-dependent economy grew in 2025 while Prime Minister Gaston Browne pressed for citizenship-by-investment reforms and climate finance for hurricane resilience."
    },
    {
      id: "BHS", m: "044", iso: "BS", name: "Bahamas", short: "Bahamas", adj: "Bahamian", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Philip Davis", role: "Prime Minister",
      pop: 0.41, gdp: 17.2, growth: 3.8, def: 0.1, troops: 1.3, stability: 72,
      blocs: ["USALLY"],
      fact: "The Bahamas' tourism rebound continued in 2025 as the government pushed hurricane rebuilding and debt reduction, with offshore finance under closer EU scrutiny."
    },
    {
      id: "BRB", m: "052", iso: "BB", name: "Barbados", short: "Barbados", adj: "Barbadian", region: "North America",
      gov: "Parliamentary republic", leader: "Mia Mottley", role: "Prime Minister",
      pop: 0.29, gdp: 7.94, growth: 2.7, def: 0.05, troops: 0.6, stability: 82,
      blocs: [],
      fact: "Mia Mottley remained one of the world's most vocal advocates for climate finance and global financial reform in 2025 as Barbados's tourism economy thrived."
    },
    {
      id: "BLZ", m: "084", iso: "BZ", name: "Belize", short: "Belize", adj: "Belizean", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "John Briceño", role: "Prime Minister",
      pop: 0.42, gdp: 3.32, growth: 2.6, def: 0.03, troops: 1.5, stability: 62,
      blocs: [],
      fact: "Belize's tourism and sugar economy grew modestly in 2025 while the government faced pressure over crime and a long-running border dispute with Guatemala at the ICJ."
    },
    {
      id: "CAN", m: "124", iso: "CA", name: "Canada", short: "Canada", adj: "Canadian", region: "North America",
      gov: "Federal parliamentary constitutional monarchy", leader: "Mark Carney", role: "Prime Minister",
      pop: 41.5, gdp: 2274, growth: 1.6, def: 28, troops: 68, stability: 82,
      blocs: ["NATO", "G7", "USALLY", "USMCA"],
      fact: "Former central banker Mark Carney won the Liberal leadership in March 2025 and became prime minister, then led the Liberals to a minority government in the 28 April election amid a trade war with Washington."
    },
    {
      id: "CRI", m: "188", iso: "CR", name: "Costa Rica", short: "Costa Rica", adj: "Costa Rican", region: "North America",
      gov: "Presidential republic", leader: "Rodrigo Chaves", role: "President",
      pop: 5.37, gdp: 102.9, growth: 4.6, def: 0.45, troops: 0, stability: 72,
      blocs: ["Pacific"],
      fact: "Costa Rica, which abolished its army in 1948, relied on eco-tourism and medical exports in 2025 while President Rodrigo Chaves clashed with courts and journalists over corruption probes."
    },
    {
      id: "CUB", m: "192", iso: "CU", name: "Cuba", short: "Cuba", adj: "Cuban", region: "North America",
      gov: "One-party socialist republic", leader: "Miguel Díaz-Canel", role: "President",
      pop: 10.9, gdp: 107, growth: -1, def: 1, troops: 49, stability: 42,
      blocs: [],
      fact: "Cuba's economy suffered another year of blackouts, fuel shortages and record emigration in 2025 as the US tightened sanctions and the island's private-sector reforms stalled."
    },
    {
      id: "DMA", m: "212", iso: "DM", name: "Dominica", short: "Dominica", adj: "Dominican", region: "North America",
      gov: "Parliamentary republic", leader: "Roosevelt Skerrit", role: "Prime Minister",
      pop: 0.075, gdp: 0.744, growth: 4.5, def: 0.02, troops: 0, stability: 80,
      blocs: [],
      fact: "Dominica's citizenship-by-investment revenues and eco-tourism funded reconstruction in 2025 as Prime Minister Roosevelt Skerrit pursued geothermal energy and climate resilience."
    },
    {
      id: "DOM", m: "214", iso: "DO", name: "Dominican Republic", short: "Dominican Rep.", adj: "Dominican", region: "North America",
      gov: "Presidential republic", leader: "Luis Abinader", role: "President",
      pop: 10.9, gdp: 127.9, growth: 2.1, def: 0.9, troops: 45, stability: 62,
      blocs: [],
      fact: "The Dominican Republic led the region in growth in 2025, buoyed by tourism and nearshoring, while President Luis Abinader cracked down on Haitian migration amid the gang crisis next door."
    },
    {
      id: "SLV", m: "222", iso: "SV", name: "El Salvador", short: "El Salvador", adj: "Salvadoran", region: "North America",
      gov: "Presidential republic", leader: "Nayib Bukele", role: "President",
      pop: 6.38, gdp: 36.7, growth: 3.9, def: 0.35, troops: 25, stability: 60,
      blocs: [],
      fact: "Nayib Bukele's gang crackdown kept homicide rates near record lows in 2025, but his mass detention regime drew human-rights criticism as El Salvador deepened ties with the IMF and the US."
    },
    {
      id: "GRD", m: "308", iso: "GD", name: "Grenada", short: "Grenada", adj: "Grenadian", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Dickon Mitchell", role: "Prime Minister",
      pop: 0.12, gdp: 1.47, growth: 4.8, def: 0.02, troops: 0, stability: 78,
      blocs: [],
      fact: "Grenada's tourism and nutmeg exports recovered in 2025 while Prime Minister Dickon Mitchell focused on hurricane reconstruction and citizenship-by-investment reforms."
    },
    {
      id: "GTM", m: "320", iso: "GT", name: "Guatemala", short: "Guatemala", adj: "Guatemalan", region: "North America",
      gov: "Presidential republic", leader: "Bernardo Arévalo", role: "President",
      pop: 18.7, gdp: 123.3, growth: 4.3, def: 0.45, troops: 18, stability: 48,
      blocs: [],
      fact: "President Bernardo Arévalo struggled to govern against entrenched prosecutors and Congress in 2025 while Guatemala's remittance-driven economy grew steadily."
    },
    {
      id: "HTI", m: "332", iso: "HT", name: "Haiti", short: "Haiti", adj: "Haitian", region: "North America",
      gov: "Transitional republic", leader: "Alix Didier Fils-Aimé", role: "Prime Minister",
      pop: 12.6, gdp: 32.1, growth: -2.7, def: 0.05, troops: 2, stability: 20,
      blocs: [],
      fact: "Haiti's gang coalition Viv Ansanm controlled most of Port-au-Prince in 2025, displacing more than a million people as a Kenyan-led security mission struggled and elections were postponed again."
    },
    {
      id: "HND", m: "340", iso: "HN", name: "Honduras", short: "Honduras", adj: "Honduran", region: "North America",
      gov: "Presidential republic", leader: "Xiomara Castro", role: "President",
      pop: 11, gdp: 39.6, growth: 3.8, def: 0.35, troops: 15, stability: 46,
      blocs: [],
      fact: "Honduras's economy grew steadily in 2025, but President Xiomara Castro's government feuded with the Trump administration over migration and extradition policy."
    },
    {
      id: "JAM", m: "388", iso: "JM", name: "Jamaica", short: "Jamaica", adj: "Jamaican", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Andrew Holness", role: "Prime Minister",
      pop: 2.75, gdp: 22.6, growth: 0.1, def: 0.3, troops: 6, stability: 66,
      blocs: [],
      fact: "Prime Minister Andrew Holness's Jamaica Labour Party won a narrow victory in the September 2025 election, a third consecutive term, as tourism and remittances stayed strong."
    },
    {
      id: "MEX", m: "484", iso: "MX", name: "Mexico", short: "Mexico", adj: "Mexican", region: "North America",
      gov: "Federal presidential republic", leader: "Claudia Sheinbaum", role: "President",
      pop: 131, gdp: 1834, growth: 1.1, def: 10, troops: 260, stability: 52,
      blocs: ["USMCA"],
      fact: "Claudia Sheinbaum, Mexico's first woman president, took office in October 2024; in 2025 she navigated US tariff threats and a sweeping judicial reform while keeping approval ratings high."
    },
    {
      id: "NIC", m: "558", iso: "NI", name: "Nicaragua", short: "Nicaragua", adj: "Nicaraguan", region: "North America",
      gov: "Authoritarian presidential republic", leader: "Daniel Ortega", role: "President",
      pop: 6.66, gdp: 22.2, growth: 4.9, def: 0.15, troops: 12, stability: 32,
      blocs: [],
      fact: "Daniel Ortega and Rosario Murillo tightened their grip in 2025, shuttering NGOs and exiling critics while Nicaragua's economy relied on remittances and US-bound exports."
    },
    {
      id: "PAN", m: "591", iso: "PA", name: "Panama", short: "Panama", adj: "Panamanian", region: "North America",
      gov: "Presidential republic", leader: "José Raúl Mulino", role: "President",
      pop: 4.57, gdp: 90.5, growth: 4.4, def: 0.35, troops: 0, stability: 62,
      blocs: ["Pacific"],
      fact: "Panama's economy boomed on logistics and mining in 2025, but President José Raúl Mulino faced US pressure over Chinese influence at the Panama Canal and a stalled copper mine."
    },
    {
      id: "KNA", m: "659", iso: "KN", name: "Saint Kitts and Nevis", short: "St Kitts & Nevis", adj: "Kittitian", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Terrance Drew", role: "Prime Minister",
      pop: 0.052, gdp: 1.08, growth: 1.5, def: 0.02, troops: 0.3, stability: 80,
      blocs: [],
      fact: "Saint Kitts and Nevis, the smallest sovereign state in the Americas, relied on tourism and citizenship-by-investment in 2025 while debating deeper CARICOM integration."
    },
    {
      id: "LCA", m: "662", iso: "LC", name: "Saint Lucia", short: "St Lucia", adj: "Saint Lucian", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Philip Pierre", role: "Prime Minister",
      pop: 0.18, gdp: 2.66, growth: -0.6, def: 0.02, troops: 0, stability: 78,
      blocs: [],
      fact: "Saint Lucia's tourism rebound continued in 2025 as Prime Minister Philip Pierre's government pushed renewable energy and crime reduction."
    },
    {
      id: "VCT", m: "670", iso: "VC", name: "Saint Vincent and the Grenadines", short: "St Vincent & Grenadines", adj: "Vincentian", region: "North America",
      gov: "Parliamentary constitutional monarchy", leader: "Ralph Gonsalves", role: "Prime Minister",
      pop: 0.11, gdp: 1.21, growth: 2.4, def: 0.02, troops: 0.4, stability: 78,
      blocs: [],
      fact: "Saint Vincent and the Grenadines balanced tourism with hurricane recovery in 2025 under Ralph Gonsalves, the Caribbean's longest-serving prime minister."
    },
    {
      id: "TTO", m: "780", iso: "TT", name: "Trinidad and Tobago", short: "Trinidad & Tobago", adj: "Trinidadian", region: "North America",
      gov: "Parliamentary republic", leader: "Kamla Persad-Bissessar", role: "Prime Minister",
      pop: 1.44, gdp: 25.9, growth: -0.5, def: 0.35, troops: 4, stability: 60,
      blocs: [],
      fact: "Trinidad and Tobago's gas and petrochemical revenues remained under pressure in 2025 while new Prime Minister Kamla Persad-Bissessar promised to tackle crime and diversify the economy."
    },
    {
      id: "USA", m: "840", iso: "US", name: "United States of America", short: "United States", adj: "American", region: "North America",
      gov: "Federal presidential republic", leader: "Donald Trump", role: "President",
      pop: 345.4, gdp: 30337, growth: 1.8, def: 850, troops: 1328, stability: 62,
      blocs: ["NATO", "G7", "USALLY", "USMCA"],
      fact: "Donald Trump began his second term on 20 January 2025, opening with sweeping tariffs, mass-deportation pledges and a government-slimming drive under the Department of Government Efficiency (DOGE)."
    },
    // South America
    {
      id: "ARG", m: "032", iso: "AR", name: "Argentina", short: "Argentina", adj: "Argentine", region: "South America",
      gov: "Federal presidential republic", leader: "Javier Milei", role: "President",
      pop: 46, gdp: 561, growth: 5.5, def: 3, troops: 82, stability: 54,
      blocs: ["Mercosur"],
      fact: "Javier Milei's austerity cut monthly inflation from more than 25% in December 2023 to single digits by 2025, while poverty fell from roughly 42% to about 32% in the first half of 2025."
    },
    {
      id: "BOL", m: "068", iso: "BO", name: "Bolivia", short: "Bolivia", adj: "Bolivian", region: "South America",
      gov: "Presidential republic", leader: "Rodrigo Paz Pereira", role: "President",
      pop: 12.6, gdp: 65.2, growth: -1.6, def: 0.55, troops: 34, stability: 40,
      blocs: ["Mercosur"],
      fact: "Bolivia's fuel and dollar shortages deepened in 2025 as the gas-rich economy slid into recession; centrist Rodrigo Paz Pereira defeated Evo Morales' ally in a run-off and took office in November."
    },
    {
      id: "BRA", m: "076", iso: "BR", name: "Brazil", short: "Brazil", adj: "Brazilian", region: "South America",
      gov: "Federal presidential republic", leader: "Luiz Inácio Lula da Silva", role: "President",
      pop: 212.6, gdp: 2257, growth: 2, def: 21, troops: 360, stability: 58,
      blocs: ["BRICS", "Mercosur"],
      fact: "Brazil hosted the COP30 climate summit in Belém in November 2025 and chaired BRICS; Lula's government paired expanded social spending with some of the world's highest real interest rates."
    },
    {
      id: "CHL", m: "152", iso: "CL", name: "Chile", short: "Chile", adj: "Chilean", region: "South America",
      gov: "Presidential republic", leader: "Gabriel Boric", role: "President",
      pop: 19.8, gdp: 365, growth: 2, def: 5, troops: 77, stability: 70,
      blocs: ["Pacific"],
      fact: "Gabriel Boric's government rolled out its national lithium strategy in 2025, while copper and battery-metal exports kept Chile among Latin America's steadiest economies."
    },
    {
      id: "COL", m: "170", iso: "CO", name: "Colombia", short: "Colombia", adj: "Colombian", region: "South America",
      gov: "Presidential republic", leader: "Gustavo Petro", role: "President",
      pop: 53.4, gdp: 419, growth: 2.5, def: 11, troops: 300, stability: 50,
      blocs: ["Pacific"],
      fact: "Gustavo Petro clashed publicly with Washington in 2025: in January Trump briefly threatened tariffs and sanctions after Colombia refused US deportation flights, before the two sides reached a deal."
    },
    {
      id: "ECU", m: "218", iso: "EC", name: "Ecuador", short: "Ecuador", adj: "Ecuadorian", region: "South America",
      gov: "Presidential republic", leader: "Daniel Noboa", role: "President",
      pop: 18.1, gdp: 130.3, growth: 3.7, def: 1.6, troops: 42, stability: 44,
      blocs: ["Pacific"],
      fact: "Daniel Noboa won re-election in April 2025 promising a hard line on gangs, while Ecuador's oil and shrimp exports kept growth positive despite a severe drought-driven power crisis."
    },
    {
      id: "GUY", m: "328", iso: "GY", name: "Guyana", short: "Guyana", adj: "Guyanese", region: "South America",
      gov: "Parliamentary republic", leader: "Irfaan Ali", role: "President",
      pop: 1.02, gdp: 26.8, growth: 19.3, def: 0.25, troops: 3.5, stability: 56,
      blocs: [],
      fact: "Guyana's economy grew at one of the world's fastest rates in 2025 as ExxonMobil ramped up offshore oil output, while a border dispute with Venezuela over the Essequibo region remained tense."
    },
    {
      id: "PRY", m: "600", iso: "PY", name: "Paraguay", short: "Paraguay", adj: "Paraguayan", region: "South America",
      gov: "Presidential republic", leader: "Santiago Peña", role: "President",
      pop: 6.42, gdp: 49.3, growth: 6.6, def: 0.4, troops: 12, stability: 60,
      blocs: ["Mercosur"],
      fact: "Paraguay's soy and beef exports underpinned solid growth in 2025 under Santiago Peña, who balanced ties with Beijing and Washington while courting foreign investment."
    },
    {
      id: "PER", m: "604", iso: "PE", name: "Peru", short: "Peru", adj: "Peruvian", region: "South America",
      gov: "Presidential republic", leader: "José Jerí", role: "President",
      pop: 34.5, gdp: 299, growth: 2.8, def: 3, troops: 81, stability: 46,
      blocs: ["Pacific"],
      fact: "José Jerí was sworn in on 10 October 2025 after Congress removed Dina Boluarte, making him Peru's seventh president since 2016."
    },
    {
      id: "SUR", m: "740", iso: "SR", name: "Suriname", short: "Suriname", adj: "Surinamese", region: "South America",
      gov: "Presidential republic", leader: "Jennifer Geerlings-Simons", role: "President",
      pop: 0.66, gdp: 4.74, growth: 4, def: 0.05, troops: 2, stability: 48,
      blocs: [],
      fact: "Jennifer Geerlings-Simons became Suriname's first woman president in July 2025 as the country's offshore oil boom approached first production and an IMF programme stabilised the economy."
    },
    {
      id: "URY", m: "858", iso: "UY", name: "Uruguay", short: "Uruguay", adj: "Uruguayan", region: "South America",
      gov: "Presidential republic", leader: "Yamandú Orsi", role: "President",
      pop: 3.49, gdp: 85.6, growth: 1.8, def: 0.85, troops: 22, stability: 80,
      blocs: ["Mercosur"],
      fact: "Leftist history teacher Yamandú Orsi took office in March 2025, promising dialogue and a modest welfare expansion as Uruguay's beef, pulp and software exports held up in a turbulent region."
    },
    {
      id: "VEN", m: "862", iso: "VE", name: "Venezuela", short: "Venezuela", adj: "Venezuelan", region: "South America",
      gov: "Federal presidential republic (contested)", leader: "Nicolás Maduro", role: "President",
      pop: 28.4, gdp: 102, growth: 2, def: 1, troops: 123, stability: 30,
      blocs: [],
      fact: "Nicolás Maduro was sworn in for a third term in January 2025 despite fraud allegations in the 2024 election; Washington escalated sanctions and began striking alleged drug boats in the Caribbean in late 2025."
    },
    // Europe
    {
      id: "ALB", m: "008", iso: "AL", name: "Albania", short: "Albania", adj: "Albanian", region: "Europe",
      gov: "Parliamentary republic", leader: "Edi Rama", role: "Prime Minister",
      pop: 2.35, gdp: 30.1, growth: 3.7, def: 0.45, troops: 8, stability: 60,
      blocs: ["NATO"],
      fact: "Edi Rama's Socialists won a fourth consecutive term in the May 2025 election as Albania advanced EU accession talks and tourism boomed along the Adriatic coast."
    },
    {
      id: "AND", m: "020", iso: "AD", name: "Andorra", short: "Andorra", adj: "Andorran", region: "Europe",
      gov: "Parliamentary co-principality", leader: "Xavier Espot Zamora", role: "Head of Government",
      pop: 0.089, gdp: 4.49, growth: 3.9, def: 0.03, troops: 0.1, stability: 88,
      blocs: [],
      fact: "Andorra advanced negotiations on an association agreement with the EU in 2025 while ski tourism and retail kept the tiny Pyrenean state prosperous."
    },
    {
      id: "ARM", m: "051", iso: "AM", name: "Armenia", short: "Armenia", adj: "Armenian", region: "Europe",
      gov: "Parliamentary republic", leader: "Nikol Pashinyan", role: "Prime Minister",
      pop: 3.09, gdp: 29.3, growth: 7.1, def: 1.4, troops: 44, stability: 52,
      blocs: [],
      fact: "Armenia and Azerbaijan moved toward a US-brokered peace deal in 2025, while Yerevan froze its CSTO participation and leaned on the EU and Washington for security guarantees."
    },
    {
      id: "AUT", m: "040", iso: "AT", name: "Austria", short: "Austria", adj: "Austrian", region: "Europe",
      gov: "Federal parliamentary republic", leader: "Christian Stocker", role: "Chancellor",
      pop: 9.2, gdp: 556, growth: 0.5, def: 4, troops: 16, stability: 78,
      blocs: ["EU"],
      fact: "Christian Stocker's grand coalition of ÖVP, SPÖ and NEOS took office on 3 March 2025, ending a five-month wait after the 2024 election and inheriting a shrinking economy and a large deficit."
    },
    {
      id: "AZE", m: "031", iso: "AZ", name: "Azerbaijan", short: "Azerbaijan", adj: "Azerbaijani", region: "Europe",
      gov: "Presidential republic (authoritarian)", leader: "Ilham Aliyev", role: "President",
      pop: 10.4, gdp: 75.9, growth: 1.4, def: 3.7, troops: 65, stability: 60,
      blocs: [],
      fact: "Azerbaijan pressed for a transport corridor through Armenia in 2025, expanded gas exports to Europe and kept a tight lid on dissent under Ilham Aliyev."
    },
    {
      id: "BLR", m: "112", iso: "BY", name: "Belarus", short: "Belarus", adj: "Belarusian", region: "Europe",
      gov: "Presidential republic (authoritarian)", leader: "Alexander Lukashenko", role: "President",
      pop: 9, gdp: 76, growth: 1.5, def: 1, troops: 48, stability: 46,
      blocs: ["CSTO", "SCO", "CNPART"],
      fact: "Alexander Lukashenko was sworn in for a seventh term in March 2025 after an election rejected by Western governments; Belarus continued to host Russian tactical nuclear weapons."
    },
    {
      id: "BEL", m: "056", iso: "BE", name: "Belgium", short: "Belgium", adj: "Belgian", region: "Europe",
      gov: "Federal parliamentary constitutional monarchy", leader: "Bart De Wever", role: "Prime Minister",
      pop: 11.9, gdp: 725.1, growth: 1, def: 8, troops: 26, stability: 70,
      blocs: ["NATO", "EU"],
      fact: "After nearly eight months of coalition talks, Flemish nationalist Bart De Wever became prime minister in February 2025, pledging to curb deficits and raise defence spending."
    },
    {
      id: "BIH", m: "070", iso: "BA", name: "Bosnia and Herzegovina", short: "Bosnia & Herz.", adj: "Bosnian", region: "Europe",
      gov: "Parliamentary republic (Dayton framework)", leader: "Borjana Krišto", role: "Chairwoman of the Council of Ministers",
      pop: 3.44, gdp: 33.6, growth: 2.4, def: 0.28, troops: 11, stability: 45,
      blocs: [],
      fact: "Bosnia's EU accession path stalled over reforms in 2025 while Republika Srpska's leadership escalated secessionist rhetoric and international oversight remained in place."
    },
    {
      id: "BGR", m: "100", iso: "BG", name: "Bulgaria", short: "Bulgaria", adj: "Bulgarian", region: "Europe",
      gov: "Parliamentary republic", leader: "Rosen Zhelyazkov", role: "Prime Minister",
      pop: 6.42, gdp: 131, growth: 3.1, def: 2.2, troops: 37, stability: 55,
      blocs: ["NATO", "EU"],
      fact: "Rosen Zhelyazkov's coalition took office in January 2025 seeking to end years of snap elections, while Sofia prepared to adopt the euro and kept military aid flowing to Ukraine."
    },
    {
      id: "HRV", m: "191", iso: "HR", name: "Croatia", short: "Croatia", adj: "Croatian", region: "Europe",
      gov: "Parliamentary republic", leader: "Andrej Plenković", role: "Prime Minister",
      pop: 3.87, gdp: 105, growth: 3.4, def: 1.4, troops: 16, stability: 68,
      blocs: ["NATO", "EU"],
      fact: "Croatia combined eurozone membership and a tourism boom with higher defence spending in 2025 under Andrej Plenković's third-term government."
    },
    {
      id: "CYP", m: "196", iso: "CY", name: "Cyprus", short: "Cyprus", adj: "Cypriot", region: "Europe",
      gov: "Presidential republic", leader: "Nikos Christodoulides", role: "President",
      pop: 0.98, gdp: 41.2, growth: 3.8, def: 0.55, troops: 12, stability: 66,
      blocs: ["EU"],
      fact: "Cyprus helped channel humanitarian aid toward Gaza and hosted regional summits in 2025, while UN-led talks on reunifying the divided island remained frozen."
    },
    {
      id: "CZE", m: "203", iso: "CZ", name: "Czechia", short: "Czechia", adj: "Czech", region: "Europe",
      gov: "Parliamentary republic", leader: "Petr Fiala", role: "Prime Minister",
      pop: 10.8, gdp: 391.8, growth: 2.6, def: 4.5, troops: 28, stability: 72,
      blocs: ["NATO", "EU"],
      fact: "Czechia led a European ammunition initiative for Ukraine and pushed to raise defence spending; Petr Fiala's cabinet lost its majority in the October 2025 election, won by Andrej Babiš's ANO."
    },
    {
      id: "DNK", m: "208", iso: "DK", name: "Denmark", short: "Denmark", adj: "Danish", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Mette Frederiksen", role: "Prime Minister",
      pop: 5.99, gdp: 470.9, growth: 3.5, def: 10.5, troops: 24, stability: 86,
      blocs: ["NATO", "EU"],
      fact: "Denmark poured billions into Arctic and Baltic defence in 2025 and took a hard line on Greenland after Donald Trump revived US claims to the island."
    },
    {
      id: "EST", m: "233", iso: "EE", name: "Estonia", short: "Estonia", adj: "Estonian", region: "Europe",
      gov: "Parliamentary republic", leader: "Kristen Michal", role: "Prime Minister",
      pop: 1.36, gdp: 47.3, growth: 1.3, def: 1.4, troops: 7.7, stability: 78,
      blocs: ["NATO", "EU"],
      fact: "Estonia kept defence spending near 3.5% of GDP, hosted NATO air policing and pressed allies for tougher sanctions on Russia through 2025."
    },
    {
      id: "FIN", m: "246", iso: "FI", name: "Finland", short: "Finland", adj: "Finnish", region: "Europe",
      gov: "Parliamentary republic", leader: "Petteri Orpo", role: "Prime Minister",
      pop: 5.6, gdp: 300, growth: 1, def: 6, troops: 24, stability: 86,
      blocs: ["NATO", "EU"],
      fact: "Finland kept its 1,340 km border with Russia closed and defence spending above NATO's 2% floor through 2025, under President Alexander Stubb and Prime Minister Petteri Orpo."
    },
    {
      id: "FRA", m: "250", iso: "FR", name: "France", short: "France", adj: "French", region: "Europe",
      gov: "Semi-presidential republic", leader: "Emmanuel Macron", role: "President",
      pop: 66.6, gdp: 3283, growth: 0.6, def: 64, troops: 200, stability: 58,
      blocs: ["NATO", "EU", "G7"],
      fact: "Sébastien Lecornu became Macron's fourth prime minister in 18 months after François Bayrou lost a confidence vote in September 2025; Lecornu then survived no-confidence votes in October as France's deficit fight continued."
    },
    {
      id: "GEO", m: "268", iso: "GE", name: "Georgia", short: "Georgia", adj: "Georgian", region: "Europe",
      gov: "Parliamentary republic", leader: "Irakli Kobakhidze", role: "Prime Minister",
      pop: 3.93, gdp: 38.1, growth: 7.5, def: 0.4, troops: 21, stability: 44,
      blocs: [],
      fact: "Georgia's Georgian Dream government faced months of mass protests in 2025 after freezing EU accession talks, while Abkhazia and South Ossetia remained outside government control."
    },
    {
      id: "DEU", m: "276", iso: "DE", name: "Germany", short: "Germany", adj: "German", region: "Europe",
      gov: "Federal parliamentary republic", leader: "Friedrich Merz", role: "Chancellor",
      pop: 84.1, gdp: 4921, growth: 0, def: 88, troops: 181, stability: 76,
      blocs: ["NATO", "EU", "G7"],
      fact: "Friedrich Merz took office on 6 May 2025 after the CDU/CSU's February election win; his coalition exempted defence spending above 1% of GDP from the debt brake and created a €500 billion infrastructure fund."
    },
    {
      id: "GRC", m: "300", iso: "GR", name: "Greece", short: "Greece", adj: "Greek", region: "Europe",
      gov: "Parliamentary republic", leader: "Kyriakos Mitsotakis", role: "Prime Minister",
      pop: 10, gdp: 260, growth: 2, def: 7, troops: 140, stability: 66,
      blocs: ["NATO", "EU"],
      fact: "Kyriakos Mitsotakis's government launched a multi-year €25 billion defence modernisation plan in 2025 while tourism and shipping kept growth near 2%."
    },
    {
      id: "HUN", m: "348", iso: "HU", name: "Hungary", short: "Hungary", adj: "Hungarian", region: "Europe",
      gov: "Parliamentary republic", leader: "Viktor Orbán", role: "Prime Minister",
      pop: 9.6, gdp: 245, growth: 1.8, def: 4, troops: 37, stability: 60,
      blocs: ["NATO", "EU"],
      fact: "Viktor Orbán's Fidesz trailed Péter Magyar's Tisza party in some 2025 polls ahead of the 2026 election, while Budapest kept delaying or blocking EU decisions on Ukraine."
    },
    {
      id: "ISL", m: "352", iso: "IS", name: "Iceland", short: "Iceland", adj: "Icelandic", region: "Europe",
      gov: "Parliamentary republic", leader: "Kristrún Frostadóttir", role: "Prime Minister",
      pop: 0.39, gdp: 38.5, growth: 1.1, def: 0.15, troops: 0.2, stability: 90,
      blocs: ["NATO"],
      fact: "Iceland's Social Democratic-led government took office in December 2024 and in 2025 balanced NATO membership with a cautious debate on EU membership as tourism and fisheries held up."
    },
    {
      id: "IRL", m: "372", iso: "IE", name: "Ireland", short: "Ireland", adj: "Irish", region: "Europe",
      gov: "Parliamentary republic", leader: "Micheál Martin", role: "Taoiseach (Prime Minister)",
      pop: 5.4, gdp: 587, growth: 3.5, def: 1.4, troops: 8, stability: 80,
      blocs: ["EU"],
      fact: "Micheál Martin became Taoiseach on 23 January 2025 under a rotating coalition deal with Fine Gael's Simon Harris; record corporate tax receipts kept Ireland's budget in surplus."
    },
    {
      id: "ITA", m: "380", iso: "IT", name: "Italy", short: "Italy", adj: "Italian", region: "Europe",
      gov: "Parliamentary republic", leader: "Giorgia Meloni", role: "Prime Minister",
      pop: 58.9, gdp: 2459, growth: 0.4, def: 38, troops: 165, stability: 62,
      blocs: ["NATO", "EU", "G7"],
      fact: "Giorgia Meloni marked three years in office in October 2025 — unusually long for postwar Italy — while sparring with France over Ukraine and managing a high budget deficit."
    },
    {
      id: "LVA", m: "428", iso: "LV", name: "Latvia", short: "Latvia", adj: "Latvian", region: "Europe",
      gov: "Parliamentary republic", leader: "Evika Siliņa", role: "Prime Minister",
      pop: 1.86, gdp: 48.6, growth: 2.1, def: 1.1, troops: 17, stability: 70,
      blocs: ["NATO", "EU"],
      fact: "Latvia raised defence spending above 3% of GDP, strengthened its eastern border and stepped up support for Ukraine during 2025."
    },
    {
      id: "LIE", m: "438", iso: "LI", name: "Liechtenstein", short: "Liechtenstein", adj: "Liechtensteiner", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Brigitte Haas", role: "Prime Minister",
      pop: 0.041, gdp: 9.03, growth: 0, def: 0.02, troops: 0.1, stability: 90,
      blocs: [],
      fact: "Brigitte Haas became Liechtenstein's first woman prime minister in March 2025 after her Patriotic Union won the February election in one of Europe's wealthiest microstates."
    },
    {
      id: "LTU", m: "440", iso: "LT", name: "Lithuania", short: "Lithuania", adj: "Lithuanian", region: "Europe",
      gov: "Semi-presidential republic", leader: "Inga Ruginienė", role: "Prime Minister",
      pop: 2.89, gdp: 95.1, growth: 2.9, def: 2.1, troops: 24, stability: 74,
      blocs: ["NATO", "EU"],
      fact: "Lithuania lifted defence spending toward 4% of GDP and fortified its border with Belarus; Inga Ruginienė took over as prime minister in August 2025 after her predecessor resigned."
    },
    {
      id: "LUX", m: "442", iso: "LU", name: "Luxembourg", short: "Luxembourg", adj: "Luxembourgish", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Luc Frieden", role: "Prime Minister",
      pop: 0.68, gdp: 101.1, growth: 0.6, def: 1, troops: 1, stability: 88,
      blocs: ["NATO", "EU"],
      fact: "Luxembourg expanded its defence budget despite its tiny army and remained the EU's wealthiest member per head under Luc Frieden's coalition in 2025."
    },
    {
      id: "MLT", m: "470", iso: "MT", name: "Malta", short: "Malta", adj: "Maltese", region: "Europe",
      gov: "Parliamentary republic", leader: "Robert Abela", role: "Prime Minister",
      pop: 0.57, gdp: 27.9, growth: 4.7, def: 0.4, troops: 2, stability: 80,
      blocs: ["EU"],
      fact: "Malta's tourism and financial-services economy grew briskly in 2025 as Prime Minister Robert Abela's government wrestled with migration pressures and a hospital privatisation inquiry."
    },
    {
      id: "MDA", m: "498", iso: "MD", name: "Moldova", short: "Moldova", adj: "Moldovan", region: "Europe",
      gov: "Presidential republic", leader: "Maia Sandu", role: "President",
      pop: 2.38, gdp: 20.3, growth: 2.4, def: 0.3, troops: 6.5, stability: 48,
      blocs: [],
      fact: "Maia Sandu's pro-EU government pushed ahead with EU accession negotiations while warning of Russian interference ahead of the July 2025 parliamentary election."
    },
    {
      id: "MCO", m: "492", iso: "MC", name: "Monaco", short: "Monaco", adj: "Monégasque", region: "Europe",
      gov: "Constitutional monarchy", leader: "Albert II", role: "Sovereign Prince",
      pop: 0.039, gdp: 8.8, growth: 2, def: 0.05, troops: 0.1, stability: 94,
      blocs: [],
      fact: "Monaco remained one of the world's wealthiest states per head in 2025 under Prince Albert II, its economy driven by finance, real estate and tourism, with France guaranteeing its defence."
    },
    {
      id: "MNE", m: "499", iso: "ME", name: "Montenegro", short: "Montenegro", adj: "Montenegrin", region: "Europe",
      gov: "Parliamentary republic", leader: "Milojko Spajić", role: "Prime Minister",
      pop: 0.62, gdp: 9.23, growth: 2.7, def: 0.15, troops: 2.4, stability: 56,
      blocs: ["NATO"],
      fact: "Montenegro pressed on with EU reform in 2025 but faced political turmoil as a long-running dispute over judicial and media appointments deepened."
    },
    {
      id: "NLD", m: "528", iso: "NL", name: "Netherlands", short: "Netherlands", adj: "Dutch", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Dick Schoof", role: "Prime Minister",
      pop: 18.3, gdp: 1273, growth: 1.3, def: 20, troops: 42, stability: 78,
      blocs: ["NATO", "EU"],
      fact: "The Netherlands hosted the June 2025 NATO summit in The Hague, where allies agreed to lift core defence spending to 3.5% of GDP by 2035; Dick Schoof's right-wing coalition backed the plan."
    },
    {
      id: "MKD", m: "807", iso: "MK", name: "North Macedonia", short: "North Macedonia", adj: "Macedonian", region: "Europe",
      gov: "Parliamentary republic", leader: "Hristijan Mickoski", role: "Prime Minister",
      pop: 1.81, gdp: 19.1, growth: 3.5, def: 0.4, troops: 8, stability: 56,
      blocs: ["NATO"],
      fact: "North Macedonia's government slowed key EU reform work in 2025 over Bulgarian demands while NATO integration and preparations for euro adoption continued."
    },
    {
      id: "NOR", m: "578", iso: "NO", name: "Norway", short: "Norway", adj: "Norwegian", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Jonas Gahr Støre", role: "Prime Minister",
      pop: 5.6, gdp: 511, growth: 1.5, def: 9.5, troops: 24, stability: 88,
      blocs: ["NATO"],
      fact: "Jonas Gahr Støre's Labour Party won the September 2025 election on a platform defending Norway's welfare state; Oslo's $1.8 trillion sovereign wealth fund remained the world's largest."
    },
    {
      id: "POL", m: "616", iso: "PL", name: "Poland", short: "Poland", adj: "Polish", region: "Europe",
      gov: "Parliamentary republic", leader: "Donald Tusk", role: "Prime Minister",
      pop: 38.1, gdp: 915, growth: 3.2, def: 38, troops: 200, stability: 70,
      blocs: ["NATO", "EU"],
      fact: "Donald Tusk's government and President Karol Nawrocki, who narrowly won the June 2025 runoff, began a tense cohabitation; Poland remained NATO's biggest defence spender relative to GDP, above 4%."
    },
    {
      id: "PRT", m: "620", iso: "PT", name: "Portugal", short: "Portugal", adj: "Portuguese", region: "Europe",
      gov: "Semi-presidential republic", leader: "Luís Montenegro", role: "Prime Minister",
      pop: 10.4, gdp: 320, growth: 2, def: 3.8, troops: 27, stability: 76,
      blocs: ["NATO", "EU"],
      fact: "Luís Montenegro's centre-right AD won the 18 May 2025 snap election and formed another minority government, promising faster growth, lower taxes and higher defence spending."
    },
    {
      id: "ROU", m: "642", iso: "RO", name: "Romania", short: "Romania", adj: "Romanian", region: "Europe",
      gov: "Semi-presidential republic", leader: "Nicușor Dan", role: "President",
      pop: 18.9, gdp: 393, growth: 2.5, def: 6, troops: 72, stability: 58,
      blocs: ["NATO", "EU"],
      fact: "Pro-EU mayor Nicușor Dan won the May 2025 presidential runoff against nationalist George Simion after the first round was annulled; Ilie Bolojan became prime minister."
    },
    {
      id: "RUS", m: "643", iso: "RU", name: "Russia", short: "Russia", adj: "Russian", region: "Europe",
      gov: "Federal semi-presidential republic (authoritarian)", leader: "Vladimir Putin", role: "President",
      pop: 144, gdp: 2197, growth: 1.5, def: 149, troops: 1200, stability: 56,
      blocs: ["BRICS", "CSTO", "SCO", "CNPART"],
      fact: "Vladimir Putin's war on Ukraine continued into its fourth year; Russia's 2025 budget raised national defence spending to a record 13.5 trillion rubles, while growth slowed sharply in the second half of 2025."
    },
    {
      id: "SMR", m: "674", iso: "SM", name: "San Marino", short: "San Marino", adj: "Sammarinese", region: "Europe",
      gov: "Parliamentary republic (diarchy)", leader: "Captains Regent", role: "Heads of State",
      pop: 0.034, gdp: 2.25, growth: 1.5, def: 0.02, troops: 0.2, stability: 90,
      blocs: [],
      fact: "San Marino, the world's oldest surviving republic, relied on tourism, banking and close ties with Italy as its rotating Captains Regent led the state through 2025."
    },
    {
      id: "SRB", m: "688", iso: "RS", name: "Serbia", short: "Serbia", adj: "Serbian", region: "Europe",
      gov: "Parliamentary republic", leader: "Aleksandar Vučić", role: "President",
      pop: 6.54, gdp: 100, growth: 2, def: 1.7, troops: 28, stability: 50,
      blocs: [],
      fact: "Serbia faced months of student-led protests after the Novi Sad railway station canopy collapse in November 2024; Prime Minister Miloš Vučević resigned in January 2025 and Đuro Macut took office in April."
    },
    {
      id: "SVK", m: "703", iso: "SK", name: "Slovakia", short: "Slovakia", adj: "Slovak", region: "Europe",
      gov: "Parliamentary republic", leader: "Robert Fico", role: "Prime Minister",
      pop: 5.42, gdp: 154.4, growth: 0.8, def: 2.4, troops: 19, stability: 60,
      blocs: ["NATO", "EU"],
      fact: "Robert Fico's government clashed with Brussels over rule-of-law reforms and took a sharply pro-Moscow line on Ukraine through 2025, while defence spending rose above 2% of GDP."
    },
    {
      id: "SVN", m: "705", iso: "SI", name: "Slovenia", short: "Slovenia", adj: "Slovenian", region: "Europe",
      gov: "Parliamentary republic", leader: "Robert Golob", role: "Prime Minister",
      pop: 2.13, gdp: 80.4, growth: 1.5, def: 0.85, troops: 7.5, stability: 76,
      blocs: ["NATO", "EU"],
      fact: "Slovenia boosted defence and infrastructure spending in 2025 while managing flood recovery and a heated debate over judicial appointments."
    },
    {
      id: "ESP", m: "724", iso: "ES", name: "Spain", short: "Spain", adj: "Spanish", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Pedro Sánchez", role: "Prime Minister",
      pop: 49.1, gdp: 1788, growth: 2.3, def: 20, troops: 120, stability: 68,
      blocs: ["NATO", "EU"],
      fact: "Pedro Sánchez's government pledged in 2025 to lift defence spending to 2% of GDP by 2029, while Spain again outperformed the eurozone with growth above 2%."
    },
    {
      id: "SWE", m: "752", iso: "SE", name: "Sweden", short: "Sweden", adj: "Swedish", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Ulf Kristersson", role: "Prime Minister",
      pop: 10.7, gdp: 616, growth: 1.2, def: 11, troops: 24, stability: 84,
      blocs: ["NATO", "EU"],
      fact: "Sweden completed its first full year as a NATO member in 2025 and ramped up defence spending and civil preparedness amid Baltic security fears."
    },
    {
      id: "CHE", m: "756", iso: "CH", name: "Switzerland", short: "Switzerland", adj: "Swiss", region: "Europe",
      gov: "Federal directorial republic", leader: "Karin Keller-Sutter", role: "President of the Confederation",
      pop: 9, gdp: 1000, growth: 1.2, def: 6, troops: 21, stability: 88,
      blocs: [],
      fact: "Karin Keller-Sutter served as President of the Swiss Confederation in 2025, as Bern balanced its traditional neutrality against pressure to align more closely with EU sanctions."
    },
    {
      id: "UKR", m: "804", iso: "UA", name: "Ukraine", short: "Ukraine", adj: "Ukrainian", region: "Europe",
      gov: "Semi-presidential republic", leader: "Volodymyr Zelenskyy", role: "President",
      pop: 38, gdp: 190, growth: 2, def: 65, troops: 800, stability: 44,
      blocs: [],
      fact: "Russia's full-scale invasion entered its fourth year in February 2025; US–Ukraine ties soured after a tense Oval Office meeting that month, and Yulia Svyrydenko replaced Denys Shmyhal as prime minister in July."
    },
    {
      id: "GBR", m: "826", iso: "GB", name: "United Kingdom", short: "United Kingdom", adj: "British", region: "Europe",
      gov: "Parliamentary constitutional monarchy", leader: "Keir Starmer", role: "Prime Minister",
      pop: 69.6, gdp: 3731, growth: 1.1, def: 81, troops: 184, stability: 68,
      blocs: ["NATO", "G7", "USALLY"],
      fact: "Keir Starmer's Labour government signed a US–UK trade deal in May 2025 and pledged to raise defence spending to 2.5% of GDP by 2027, while immigration and welfare rows dominated domestic politics."
    },
    {
      id: "VAT", m: "336", iso: "VA", name: "Vatican City", short: "Vatican City", adj: "Vatican", region: "Europe",
      gov: "Theocracy (elective monarchy)", leader: "Pope Leo XIV", role: "Sovereign of the Vatican City State",
      pop: 0.001, gdp: 0.03, growth: 0, def: 0.01, troops: 0.1, stability: 96,
      blocs: [],
      fact: "Cardinal Robert Prevost was elected Pope Leo XIV in May 2025, succeeding Francis and inheriting a Vatican pursuing reform and diplomacy over the wars in Ukraine and Gaza."
    },
    // Middle East
    {
      id: "BHR", m: "048", iso: "BH", name: "Bahrain", short: "Bahrain", adj: "Bahraini", region: "Middle East",
      gov: "Constitutional monarchy", leader: "Hamad bin Isa Al Khalifa", role: "King",
      pop: 1.6, gdp: 49, growth: 3.5, def: 1.5, troops: 13, stability: 60,
      blocs: ["GCC", "USALLY"],
      fact: "Bahrain hosted US naval headquarters and stayed a close Gulf partner in 2025 while balancing ties with Saudi Arabia and Iran."
    },
    {
      id: "EGY", m: "818", iso: "EG", name: "Egypt", short: "Egypt", adj: "Egyptian", region: "Middle East",
      gov: "Presidential republic (authoritarian)", leader: "Abdel Fattah el-Sisi", role: "President",
      pop: 118.4, gdp: 361, growth: 4, def: 4, troops: 440, stability: 54,
      blocs: ["BRICS", "AU"],
      fact: "Abdel Fattah el-Sisi's government helped mediate the January 2025 Gaza ceasefire and hosted an Arab summit in March that rejected plans to displace Palestinians; Egypt also joined BRICS and leaned on Gulf deposits to manage its debt."
    },
    {
      id: "IRN", m: "364", iso: "IR", name: "Iran", short: "Iran", adj: "Iranian", region: "Middle East",
      gov: "Islamic republic (theocratic)", leader: "Ali Khamenei", role: "Supreme Leader",
      pop: 92.4, gdp: 434, growth: 0.5, def: 10, troops: 610, stability: 44,
      blocs: ["BRICS", "SCO", "CNPART"],
      fact: "Iran's rial hit record lows in 2025 and inflation stayed above 35%; Britain, France and Germany triggered the UN 'snapback' of sanctions in August, with restrictions returning in September. President Masoud Pezeshkian struggled to revive nuclear talks."
    },
    {
      id: "IRQ", m: "368", iso: "IQ", name: "Iraq", short: "Iraq", adj: "Iraqi", region: "Middle East",
      gov: "Federal parliamentary republic", leader: "Mohammed Shia' Al Sudani", role: "Prime Minister",
      pop: 45.5, gdp: 264.2, growth: -0.4, def: 8, troops: 200, stability: 38,
      blocs: [],
      fact: "Iraq's Prime Minister Mohammed Shia' Al Sudani tried to balance US pressure over Iran-aligned militias in 2025 while oil revenues remained hostage to pipeline disruptions and low prices."
    },
    {
      id: "ISR", m: "376", iso: "IL", name: "Israel", short: "Israel", adj: "Israeli", region: "Middle East",
      gov: "Parliamentary democracy", leader: "Benjamin Netanyahu", role: "Prime Minister",
      pop: 9.5, gdp: 530, growth: 2.8, def: 42, troops: 170, stability: 50,
      blocs: ["USALLY"],
      fact: "Israel resumed large-scale strikes on Gaza in March 2025 after a ceasefire collapsed and expanded operations in Gaza City in September; Netanyahu's coalition faced mass protests over the war and his corruption trial."
    },
    {
      id: "JOR", m: "400", iso: "JO", name: "Jordan", short: "Jordan", adj: "Jordanian", region: "Middle East",
      gov: "Parliamentary constitutional monarchy", leader: "Abdullah II", role: "King",
      pop: 11.9, gdp: 61.7, growth: 2.8, def: 2.3, troops: 100, stability: 56,
      blocs: ["USALLY"],
      fact: "Jordan's King Abdullah II faced US pressure over the kingdom's role in Gaza and its ties with Hamas in 2025, while the IMF-backed economy and a severe water crisis weighed on the country."
    },
    {
      id: "KWT", m: "414", iso: "KW", name: "Kuwait", short: "Kuwait", adj: "Kuwaiti", region: "Middle East",
      gov: "Constitutional monarchy", leader: "Mishal Al-Ahmad Al-Jaber Al-Sabah", role: "Emir",
      pop: 4.98, gdp: 157.2, growth: 2.7, def: 8.5, troops: 17, stability: 68,
      blocs: ["GCC", "USALLY"],
      fact: "Kuwait's new emir, Sheikh Mishal, suspended parliament in 2024 and ruled by decree in 2025 as the oil-rich state struggled to pass a debt law and diversify its economy."
    },
    {
      id: "LBN", m: "422", iso: "LB", name: "Lebanon", short: "Lebanon", adj: "Lebanese", region: "Middle East",
      gov: "Parliamentary republic", leader: "Joseph Aoun", role: "President",
      pop: 5.85, gdp: 34.5, growth: 4, def: 0.15, troops: 75, stability: 34,
      blocs: [],
      fact: "Lebanon elected army chief Joseph Aoun as president in January 2025, ending a two-year vacuum, and a ceasefire with Israel held shakily as reconstruction needs mounted."
    },
    {
      id: "OMN", m: "512", iso: "OM", name: "Oman", short: "Oman", adj: "Omani", region: "Middle East",
      gov: "Absolute monarchy", leader: "Haitham bin Tariq", role: "Sultan",
      pop: 5.31, gdp: 109.4, growth: 2.4, def: 6, troops: 45, stability: 72,
      blocs: ["GCC"],
      fact: "Oman's Sultan Haitham balanced ties with Iran, the US and Gulf neighbours in 2025 while fiscal reforms and tourism investment aimed to cut oil dependence."
    },
    {
      id: "PSE", m: "275", iso: "PS", name: "Palestine", short: "Palestine", adj: "Palestinian", region: "Middle East",
      gov: "Semi-presidential republic (occupied)", leader: "Mahmoud Abbas", role: "President",
      pop: 5.5, gdp: 14, growth: -2, def: 0.3, troops: 30, stability: 20,
      blocs: [],
      fact: "The Palestinian Authority remained fractured between the Israeli-occupied West Bank and Hamas-run Gaza in 2025 as the Gaza war's devastation and settler violence dominated Palestinian politics."
    },
    {
      id: "QAT", m: "634", iso: "QA", name: "Qatar", short: "Qatar", adj: "Qatari", region: "Middle East",
      gov: "Absolute monarchy", leader: "Tamim bin Hamad Al Thani", role: "Emir",
      pop: 3.1, gdp: 230, growth: 2.4, def: 8, troops: 17, stability: 76,
      blocs: ["GCC", "USALLY"],
      fact: "Qatar helped broker the January 2025 Gaza ceasefire and prisoner exchange and stayed one of the world's most active mediators, while pressing ahead with a huge expansion of its liquefied natural gas output."
    },
    {
      id: "SAU", m: "682", iso: "SA", name: "Saudi Arabia", short: "Saudi Arabia", adj: "Saudi", region: "Middle East",
      gov: "Absolute monarchy", leader: "Mohammed bin Salman", role: "Crown Prince & Prime Minister",
      pop: 34.6, gdp: 1135, growth: 3, def: 80, troops: 257, stability: 72,
      blocs: ["GCC"],
      fact: "Mohammed bin Salman secured a US strategic economic partnership in May 2025, including a $600 billion Saudi investment pledge, and pursued a US security pact and civil-nuclear deal."
    },
    {
      id: "SYR", m: "760", iso: "SY", name: "Syria", short: "Syria", adj: "Syrian", region: "Middle East",
      gov: "Transitional government", leader: "Ahmed al-Sharaa", role: "Interim President",
      pop: 24.5, gdp: 21, growth: 1.5, def: 1, troops: 130, stability: 28,
      blocs: [],
      fact: "Bashar al-Assad's regime fell in December 2024; in 2025 interim President Ahmed al-Sharaa dissolved the old security apparatus and sought sanctions relief and reconstruction funds while sectarian violence and Israeli strikes persisted."
    },
    {
      id: "TUR", m: "792", iso: "TR", name: "Turkey", short: "Turkey", adj: "Turkish", region: "Middle East",
      gov: "Presidential republic", leader: "Recep Tayyip Erdoğan", role: "President",
      pop: 87.7, gdp: 1438, growth: 3, def: 25, troops: 425, stability: 54,
      blocs: ["NATO"],
      fact: "Istanbul mayor Ekrem İmamoğlu, Erdoğan's main rival, was arrested in March 2025, triggering mass protests and a lira selloff; Turkey also hosted Russia–Ukraine talks in Istanbul in May."
    },
    {
      id: "ARE", m: "784", iso: "AE", name: "United Arab Emirates", short: "UAE", adj: "Emirati", region: "Middle East",
      gov: "Federal absolute monarchy", leader: "Mohamed bin Zayed Al Nahyan", role: "President",
      pop: 11.3, gdp: 568, growth: 4, def: 23, troops: 65, stability: 80,
      blocs: ["GCC", "BRICS"],
      fact: "The UAE deepened its US ties with a $1.4 trillion, ten-year investment pledge in AI and energy announced in May 2025, while remaining a BRICS member and a hub for talks on Ukraine and Gaza."
    },
    {
      id: "YEM", m: "887", iso: "YE", name: "Yemen", short: "Yemen", adj: "Yemeni", region: "Middle East",
      gov: "Presidential council (internationally recognised)", leader: "Rashad al-Alimi", role: "Chairman of the Presidential Leadership Council",
      pop: 18.8, gdp: 7.86, growth: -0.5, def: 0.35, troops: 40, stability: 20,
      blocs: [],
      fact: "Yemen's Houthi movement controlled much of the north and Red Sea coast in 2025, drawing repeated US and Israeli strikes while the UN warned of one of the world's worst humanitarian crises."
    },
    // Central Asia
    {
      id: "KAZ", m: "398", iso: "KZ", name: "Kazakhstan", short: "Kazakhstan", adj: "Kazakh", region: "Central Asia",
      gov: "Presidential republic", leader: "Kassym-Jomart Tokayev", role: "President",
      pop: 20.8, gdp: 296, growth: 4, def: 1.5, troops: 110, stability: 58,
      blocs: ["CSTO", "SCO"],
      fact: "A Ukrainian drone strike on the Caspian Pipeline Consortium terminal in February 2025 briefly disrupted a key oil export route, as Astana balanced ties with Moscow, Beijing and Washington."
    },
    {
      id: "KGZ", m: "417", iso: "KG", name: "Kyrgyzstan", short: "Kyrgyzstan", adj: "Kyrgyz", region: "Central Asia",
      gov: "Presidential republic", leader: "Sadyr Japarov", role: "President",
      pop: 7.23, gdp: 22.6, growth: 11.1, def: 0.3, troops: 11, stability: 46,
      blocs: ["CSTO", "SCO"],
      fact: "Kyrgyzstan's economy grew strongly on gold and re-exports to Russia in 2025, while President Sadyr Japarov's constitutional changes kept power concentrated in the presidency."
    },
    {
      id: "TJK", m: "762", iso: "TJ", name: "Tajikistan", short: "Tajikistan", adj: "Tajik", region: "Central Asia",
      gov: "Presidential republic (authoritarian)", leader: "Emomali Rahmon", role: "President",
      pop: 10.4, gdp: 17.5, growth: 8.4, def: 0.25, troops: 9.5, stability: 50,
      blocs: ["CSTO", "SCO"],
      fact: "Tajikistan's hydropower and remittances from Russia sustained the economy in 2025 as President Emomali Rahmon, in power since 1992, kept tight control and leased land to Chinese and Russian bases."
    },
    {
      id: "TKM", m: "795", iso: "TM", name: "Turkmenistan", short: "Turkmenistan", adj: "Turkmen", region: "Central Asia",
      gov: "Presidential republic (authoritarian)", leader: "Serdar Berdimuhamedow", role: "President",
      pop: 6.68, gdp: 77.4, growth: 3.6, def: 0.8, troops: 36, stability: 55,
      blocs: [],
      fact: "Gas-rich Turkmenistan remained one of the world's most closed states in 2025, courting Chinese and Turkish energy buyers while suppressing dissent under Serdar Berdimuhamedow."
    },
    {
      id: "UZB", m: "860", iso: "UZ", name: "Uzbekistan", short: "Uzbekistan", adj: "Uzbek", region: "Central Asia",
      gov: "Presidential republic", leader: "Shavkat Mirziyoyev", role: "President",
      pop: 37.1, gdp: 128, growth: 5.5, def: 1.2, troops: 48, stability: 56,
      blocs: ["SCO"],
      fact: "Shavkat Mirziyoyev's government kept up economic liberalisation in 2025 — privatization, WTO accession work and closer ties with the EU and Turkey — as the economy grew around 6%."
    },
    // South Asia
    {
      id: "AFG", m: "004", iso: "AF", name: "Afghanistan", short: "Afghanistan", adj: "Afghan", region: "South Asia",
      gov: "Islamic emirate (Taliban)", leader: "Hibatullah Akhundzada", role: "Supreme Leader",
      pop: 43.8, gdp: 19.7, growth: 1.5, def: 0.3, troops: 150, stability: 26,
      blocs: [],
      fact: "The Taliban marked four years in power in 2025 with Afghanistan still unrecognised by any UN member, its economy propped up by aid and its hardline edicts barring women from education and most work."
    },
    {
      id: "BGD", m: "050", iso: "BD", name: "Bangladesh", short: "Bangladesh", adj: "Bangladeshi", region: "South Asia",
      gov: "Parliamentary republic (interim government)", leader: "Muhammad Yunus", role: "Chief Adviser",
      pop: 175.7, gdp: 470, growth: 4, def: 2.2, troops: 163, stability: 42,
      blocs: [],
      fact: "Nobel laureate Muhammad Yunus's interim government governed through 2025 after Sheikh Hasina's ouster, with elections expected in February 2026; inflation eased but youth unemployment stayed high."
    },
    {
      id: "BTN", m: "064", iso: "BT", name: "Bhutan", short: "Bhutan", adj: "Bhutanese", region: "South Asia",
      gov: "Constitutional monarchy", leader: "Jigme Khesar Namgyel Wangchuck", role: "King",
      pop: 0.79, gdp: 3.51, growth: 8.2, def: 0.05, troops: 6, stability: 76,
      blocs: [],
      fact: "Bhutan pursued Gelephu Mindfulness City, a huge investment hub championed by the king, while staying dependent on Indian trade and hydropower in 2025."
    },
    {
      id: "IND", m: "356", iso: "IN", name: "India", short: "India", adj: "Indian", region: "South Asia",
      gov: "Federal parliamentary republic", leader: "Narendra Modi", role: "Prime Minister",
      pop: 1463.9, gdp: 4187, growth: 6.5, def: 86, troops: 1450, stability: 64,
      blocs: ["BRICS", "SCO"],
      fact: "India stayed the fastest-growing major economy in 2025, even as US tariffs of up to 50% over Russian oil purchases hit exports; India and Pakistan fought a four-day border conflict in May."
    },
    {
      id: "MDV", m: "462", iso: "MV", name: "Maldives", short: "Maldives", adj: "Maldivian", region: "South Asia",
      gov: "Presidential republic", leader: "Mohamed Muizzu", role: "President",
      pop: 0.41, gdp: 7.76, growth: 6.3, def: 0.15, troops: 2.5, stability: 50,
      blocs: [],
      fact: "The Maldives' tourism-dependent economy came under strain in 2025 from heavy Chinese debt and falling reserves, while President Mohamed Muizzu pivoted toward Ankara and Beijing."
    },
    {
      id: "NPL", m: "524", iso: "NP", name: "Nepal", short: "Nepal", adj: "Nepali", region: "South Asia",
      gov: "Federal parliamentary republic", leader: "Sushila Karki", role: "Interim Prime Minister",
      pop: 29.6, gdp: 45.5, growth: 4.4, def: 0.45, troops: 96, stability: 44,
      blocs: [],
      fact: "Gen-Z protests in September 2025 toppled Prime Minister K.P. Sharma Oli and left dozens dead; former chief justice Sushila Karki took over as interim premier promising elections in March 2026."
    },
    {
      id: "PAK", m: "586", iso: "PK", name: "Pakistan", short: "Pakistan", adj: "Pakistani", region: "South Asia",
      gov: "Federal parliamentary republic", leader: "Shehbaz Sharif", role: "Prime Minister",
      pop: 255.2, gdp: 375, growth: 3, def: 10, troops: 654, stability: 40,
      blocs: ["SCO", "CNPART"],
      fact: "Pakistan and India fought a four-day conflict in May 2025; Islamabad later created the post of Chief of Defence Forces and appointed army chief Asim Munir to it, while an IMF programme kept the economy afloat."
    },
    {
      id: "LKA", m: "144", iso: "LK", name: "Sri Lanka", short: "Sri Lanka", adj: "Sri Lankan", region: "South Asia",
      gov: "Presidential republic", leader: "Anura Kumara Dissanayake", role: "President",
      pop: 21.8, gdp: 108.9, growth: 5, def: 1.4, troops: 255, stability: 54,
      blocs: [],
      fact: "President Anura Kumara Dissanayake's leftist NPP government won a landslide in late 2024 and in 2025 eased IMF austerity slightly while pursuing debt restructuring and recovery from the 2022 collapse."
    },
    // East Asia
    {
      id: "CHN", m: "156", iso: "CN", name: "China", short: "China", adj: "Chinese", region: "East Asia",
      gov: "Communist one-party state", leader: "Xi Jinping", role: "General Secretary & President",
      pop: 1408, gdp: 19535, growth: 4, def: 314, troops: 2035, stability: 78,
      blocs: ["BRICS", "SCO", "CNPART"],
      fact: "China entered 2025 with a property slump and deflationary pressure; Beijing set an 'around 5%' growth target, unveiled an AI-plus industrial push and struck a tariff truce with Washington in May after rates had spiralled above 100%."
    },
    {
      id: "JPN", m: "392", iso: "JP", name: "Japan", short: "Japan", adj: "Japanese", region: "East Asia",
      gov: "Parliamentary constitutional monarchy", leader: "Sanae Takaichi", role: "Prime Minister",
      pop: 123.1, gdp: 4390, growth: 0.6, def: 55, troops: 247, stability: 80,
      blocs: ["G7", "USALLY"],
      fact: "Sanae Takaichi became Japan's first female prime minister on 21 October 2025 after Shigeru Ishiba resigned; her coalition with Ishin no Kai took office amid US tariffs and rising prices."
    },
    {
      id: "MNG", m: "496", iso: "MN", name: "Mongolia", short: "Mongolia", adj: "Mongolian", region: "East Asia",
      gov: "Semi-presidential republic", leader: "Gombojavyn Zandanshatar", role: "Prime Minister",
      pop: 3.59, gdp: 25.4, growth: 6.8, def: 0.2, troops: 10, stability: 64,
      blocs: [],
      fact: "Mongolia's copper and coal exports to China grew in 2025, but a political crisis over a hidden-ownership scandal forced Prime Minister Luvsannamsrain Oyun-Erdene out in March, bringing Gombojavyn Zandanshatar to office."
    },
    {
      id: "PRK", m: "408", iso: "KP", name: "North Korea", short: "North Korea", adj: "North Korean", region: "East Asia",
      gov: "One-party totalitarian state", leader: "Kim Jong Un", role: "Supreme Leader",
      pop: 26.5, gdp: 30, growth: 1, def: 4, troops: 1280, stability: 60,
      blocs: ["CNPART"],
      fact: "Kim Jong Un attended Russia's Victory Day parade in Moscow in May 2025 and deepened military ties with Vladimir Putin, including sending thousands of troops and weapons to fight in Ukraine."
    },
    {
      id: "KOR", m: "410", iso: "KR", name: "South Korea", short: "South Korea", adj: "South Korean", region: "East Asia",
      gov: "Presidential republic", leader: "Lee Jae-myung", role: "President",
      pop: 51.7, gdp: 1861, growth: 1, def: 48, troops: 500, stability: 68,
      blocs: ["USALLY"],
      fact: "Lee Jae-myung won the 3 June 2025 snap presidential election after Yoon Suk Yeol's martial-law attempt led to his impeachment and removal by the Constitutional Court in April."
    },
    // Southeast Asia
    {
      id: "BRN", m: "096", iso: "BN", name: "Brunei", short: "Brunei", adj: "Bruneian", region: "Southeast Asia",
      gov: "Absolute monarchy", leader: "Hassanal Bolkiah", role: "Sultan",
      pop: 0.46, gdp: 15, growth: 1, def: 0.45, troops: 7, stability: 80,
      blocs: ["ASEAN"],
      fact: "Oil- and gas-rich Brunei stayed one of Asia's wealthiest states per head in 2025 as Sultan Hassanal Bolkiah pushed the Wawasan 2035 diversification plan."
    },
    {
      id: "KHM", m: "116", iso: "KH", name: "Cambodia", short: "Cambodia", adj: "Cambodian", region: "Southeast Asia",
      gov: "Parliamentary constitutional monarchy", leader: "Hun Manet", role: "Prime Minister",
      pop: 17.8, gdp: 50.7, growth: 5.3, def: 0.8, troops: 125, stability: 52,
      blocs: ["ASEAN", "CNPART"],
      fact: "Cambodia's Prime Minister Hun Manet consolidated power in 2025, deepened ties with China and clashed with Thailand in deadly border fighting in July before a US-brokered truce."
    },
    {
      id: "IDN", m: "360", iso: "ID", name: "Indonesia", short: "Indonesia", adj: "Indonesian", region: "Southeast Asia",
      gov: "Presidential republic", leader: "Prabowo Subianto", role: "President",
      pop: 285.7, gdp: 1492, growth: 4.7, def: 10, troops: 400, stability: 66,
      blocs: ["ASEAN", "BRICS"],
      fact: "Indonesia became the 11th full member of BRICS in January 2025; Prabowo Subianto launched the Danantara sovereign wealth fund and a flagship free-meal programme, even as his spending plans rattled markets."
    },
    {
      id: "LAO", m: "418", iso: "LA", name: "Laos", short: "Laos", adj: "Lao", region: "Southeast Asia",
      gov: "Communist one-party state", leader: "Thongloun Sisoulith", role: "General Secretary & President",
      pop: 7.79, gdp: 16.9, growth: 4.8, def: 0.1, troops: 30, stability: 38,
      blocs: ["ASEAN", "CNPART"],
      fact: "Laos's debt crisis and inflation persisted in 2025, with electricity exports and the China-Laos railway propping up the economy while the communist party kept its grip."
    },
    {
      id: "MYS", m: "458", iso: "MY", name: "Malaysia", short: "Malaysia", adj: "Malaysian", region: "Southeast Asia",
      gov: "Federal parliamentary constitutional monarchy", leader: "Anwar Ibrahim", role: "Prime Minister",
      pop: 35.6, gdp: 445, growth: 4.4, def: 4.2, troops: 113, stability: 64,
      blocs: ["ASEAN"],
      fact: "Malaysia chaired ASEAN in 2025 and hosted the October summit in Kuala Lumpur, where Cambodia and Thailand signed a US-brokered border agreement; Anwar Ibrahim also pushed the Johor–Singapore special economic zone."
    },
    {
      id: "MMR", m: "104", iso: "MM", name: "Myanmar", short: "Myanmar", adj: "Burmese", region: "Southeast Asia",
      gov: "Military junta", leader: "Min Aung Hlaing", role: "Chairman of the State Administration Council",
      pop: 54.9, gdp: 82.3, growth: -2, def: 2.1, troops: 350, stability: 28,
      blocs: ["ASEAN", "CNPART"],
      fact: "Myanmar's civil war widened in 2025 as ethnic armies and pro-democracy forces seized swathes of territory, while the junta announced elections for December 2025 that opponents dismissed as a sham."
    },
    {
      id: "PHL", m: "608", iso: "PH", name: "Philippines", short: "Philippines", adj: "Filipino", region: "Southeast Asia",
      gov: "Presidential republic", leader: "Ferdinand Marcos Jr.", role: "President",
      pop: 116.8, gdp: 500, growth: 5.7, def: 4.6, troops: 145, stability: 54,
      blocs: ["ASEAN", "USALLY"],
      fact: "Ferdinand Marcos Jr.'s allies swept the May 2025 midterm elections, but his feud with Vice President Sara Duterte deepened as her impeachment case moved forward; Manila kept confronting Beijing in the South China Sea."
    },
    {
      id: "SGP", m: "702", iso: "SG", name: "Singapore", short: "Singapore", adj: "Singaporean", region: "Southeast Asia",
      gov: "Parliamentary republic", leader: "Lawrence Wong", role: "Prime Minister",
      pop: 6.08, gdp: 603.9, growth: 5, def: 14.5, troops: 51, stability: 88,
      blocs: ["ASEAN"],
      fact: "Singapore's trade-dependent economy stayed among the world's most competitive in 2025; Prime Minister Lawrence Wong's PAP won a strong mandate in the May election and deepened AI and defence ties with Washington."
    },
    {
      id: "THA", m: "764", iso: "TH", name: "Thailand", short: "Thailand", adj: "Thai", region: "Southeast Asia",
      gov: "Parliamentary constitutional monarchy", leader: "Anutin Charnvirakul", role: "Prime Minister",
      pop: 71.6, gdp: 546, growth: 2, def: 6, troops: 360, stability: 48,
      blocs: ["ASEAN", "USALLY"],
      fact: "Thailand fought deadly border clashes with Cambodia in July 2025; the Constitutional Court removed Prime Minister Paetongtarn Shinawatra in August, and Anutin Charnvirakul took office in September."
    },
    {
      id: "TLS", m: "626", iso: "TL", name: "Timor-Leste", short: "Timor-Leste", adj: "Timorese", region: "Southeast Asia",
      gov: "Semi-presidential republic", leader: "José Ramos-Horta", role: "President",
      pop: 1.41, gdp: 2.06, growth: 4.5, def: 0.05, troops: 2.3, stability: 56,
      blocs: ["ASEAN"],
      fact: "Timor-Leste moved toward full ASEAN membership in 2025 while a long-delayed gas project with Australia remained stuck in negotiation."
    },
    {
      id: "VNM", m: "704", iso: "VN", name: "Vietnam", short: "Vietnam", adj: "Vietnamese", region: "Southeast Asia",
      gov: "Communist one-party state", leader: "Tô Lâm", role: "General Secretary",
      pop: 101.6, gdp: 470, growth: 6.1, def: 8, troops: 482, stability: 66,
      blocs: ["ASEAN"],
      fact: "Vietnam merged its 63 provinces into 34 in July 2025 as part of Tô Lâm's sweeping administrative reform; the export hub also front-loaded shipments to the US ahead of steep tariffs."
    },
    // Africa
    {
      id: "DZA", m: "012", iso: "DZ", name: "Algeria", short: "Algeria", adj: "Algerian", region: "Africa",
      gov: "Presidential republic", leader: "Abdelmadjid Tebboune", role: "President",
      pop: 47.4, gdp: 270, growth: 3, def: 10, troops: 325, stability: 58,
      blocs: ["AU"],
      fact: "Algeria's gas exports and a double-digit defence budget underpinned Abdelmadjid Tebboune's government as diplomatic tensions with Mali, Morocco and France simmered through 2025."
    },
    {
      id: "AGO", m: "024", iso: "AO", name: "Angola", short: "Angola", adj: "Angolan", region: "Africa",
      gov: "Presidential republic", leader: "João Lourenço", role: "President",
      pop: 39.2, gdp: 140.7, growth: 3.1, def: 4, troops: 117, stability: 50,
      blocs: ["AU"],
      fact: "Angola mediated a ceasefire between DR Congo and M23 rebels in 2025 and joined a US-backed Lobito Corridor push while seeking to reduce its dependence on oil."
    },
    {
      id: "BEN", m: "204", iso: "BJ", name: "Benin", short: "Benin", adj: "Beninese", region: "Africa",
      gov: "Presidential republic", leader: "Patrice Talon", role: "President",
      pop: 14.8, gdp: 24.6, growth: 8.1, def: 0.35, troops: 12, stability: 54,
      blocs: ["AU"],
      fact: "Benin's cotton and port economy grew strongly in 2025 while the government faced criticism over the jailing of opponents ahead of the 2026 presidential election."
    },
    {
      id: "BWA", m: "072", iso: "BW", name: "Botswana", short: "Botswana", adj: "Batswana", region: "Africa",
      gov: "Parliamentary republic", leader: "Duma Boko", role: "President",
      pop: 2.55, gdp: 19.9, growth: -0.7, def: 0.65, troops: 9, stability: 74,
      blocs: ["AU"],
      fact: "Duma Boko took office in November 2024 after his Umbrella for Democratic Change ended nearly six decades of BDP rule; a diamond revenue slump in 2025 forced spending cuts."
    },
    {
      id: "BFA", m: "854", iso: "BF", name: "Burkina Faso", short: "Burkina Faso", adj: "Burkinabè", region: "Africa",
      gov: "Military junta", leader: "Ibrahim Traoré", role: "President",
      pop: 24.1, gdp: 27.7, growth: 5.3, def: 0.5, troops: 12, stability: 30,
      blocs: ["AU"],
      fact: "Burkina Faso's military government expanded a civilian militia and formed a confederation with Mali and Niger while jihadist violence displaced millions in 2025."
    },
    {
      id: "BDI", m: "108", iso: "BI", name: "Burundi", short: "Burundi", adj: "Burundian", region: "Africa",
      gov: "Presidential republic", leader: "Évariste Ndayishimiye", role: "President",
      pop: 14.5, gdp: 6.78, growth: 4.2, def: 0.1, troops: 31, stability: 36,
      blocs: ["AU"],
      fact: "Burundi's economy struggled with fuel shortages and inflation in 2025, while tensions with Rwanda and the M23 conflict in eastern DR Congo kept the region on edge."
    },
    {
      id: "CPV", m: "132", iso: "CV", name: "Cabo Verde", short: "Cabo Verde", adj: "Cape Verdean", region: "Africa",
      gov: "Parliamentary republic", leader: "Ulisses Correia e Silva", role: "Prime Minister",
      pop: 0.51, gdp: 3.06, growth: 6.3, def: 0.02, troops: 1.2, stability: 80,
      blocs: ["AU"],
      fact: "Cabo Verde's tourism-powered economy grew briskly in 2025 as the archipelago deepened ties with the EU and NATO and pushed renewable energy investment."
    },
    {
      id: "CMR", m: "120", iso: "CM", name: "Cameroon", short: "Cameroon", adj: "Cameroonian", region: "Africa",
      gov: "Presidential republic", leader: "Paul Biya", role: "President",
      pop: 29.9, gdp: 59.2, growth: 3.5, def: 0.5, troops: 36, stability: 44,
      blocs: ["AU"],
      fact: "Paul Biya, in power since 1982, was declared the winner of October 2025's presidential election amid boycotts and low turnout, while anglophone conflict and Boko Haram attacks persisted."
    },
    {
      id: "CAF", m: "140", iso: "CF", name: "Central African Republic", short: "Central African Rep.", adj: "Central African", region: "Africa",
      gov: "Presidential republic", leader: "Faustin-Archange Touadéra", role: "President",
      pop: 5.51, gdp: 4.64, growth: 5.8, def: 0.1, troops: 10, stability: 28,
      blocs: ["AU"],
      fact: "The Central African Republic remained reliant on Russian mercenaries and Rwandan troops for security in 2025 while gold and diamond smuggling drained state revenue."
    },
    {
      id: "TCD", m: "148", iso: "TD", name: "Chad", short: "Chad", adj: "Chadian", region: "Africa",
      gov: "Presidential republic", leader: "Mahamat Idriss Déby", role: "President",
      pop: 19, gdp: 22, growth: 5.1, def: 0.4, troops: 33, stability: 34,
      blocs: ["AU"],
      fact: "Chad ended its military cooperation with France in late 2024 and in 2025 faced an influx of Sudanese refugees alongside continued Boko Haram and rebel pressures."
    },
    {
      id: "COM", m: "174", iso: "KM", name: "Comoros", short: "Comoros", adj: "Comorian", region: "Africa",
      gov: "Federal presidential republic", leader: "Azali Assoumani", role: "President",
      pop: 0.91, gdp: 1.61, growth: 3.8, def: 0.02, troops: 0.5, stability: 58,
      blocs: ["AU"],
      fact: "Comoros relied on remittances, vanilla and ylang-ylang exports in 2025 while President Azali Assoumani, re-elected in a disputed 2024 vote, faced persistent opposition complaints."
    },
    {
      id: "CIV", m: "384", iso: "CI", name: "Côte d'Ivoire", short: "Côte d'Ivoire", adj: "Ivorian", region: "Africa",
      gov: "Presidential republic", leader: "Alassane Ouattara", role: "President",
      pop: 32.9, gdp: 99.9, growth: 6.5, def: 0.55, troops: 27, stability: 58,
      blocs: ["AU"],
      fact: "Côte d'Ivoire's cocoa and oil wealth drove solid growth in 2025; Alassane Ouattara won a contested fourth term in October after the main opposition boycotted the vote."
    },
    {
      id: "DJI", m: "262", iso: "DJ", name: "Djibouti", short: "Djibouti", adj: "Djiboutian", region: "Africa",
      gov: "Presidential republic", leader: "Ismaïl Omar Guelleh", role: "President",
      pop: 1.06, gdp: 4.49, growth: 4.9, def: 0.25, troops: 10, stability: 62,
      blocs: ["AU"],
      fact: "Djibouti's ports and foreign military bases kept its economy afloat in 2025 as the government balanced ties with China, the US and Gulf states."
    },
    {
      id: "COD", m: "180", iso: "CD", name: "DR Congo", short: "DR Congo", adj: "Congolese", region: "Africa",
      gov: "Semi-presidential republic", leader: "Félix Tshisekedi", role: "President",
      pop: 112.8, gdp: 80, growth: 4.7, def: 0.5, troops: 130, stability: 30,
      blocs: ["AU"],
      fact: "Rwanda-backed M23 rebels captured Goma and Bukavu in early 2025; under US mediation, DR Congo and Rwanda signed a peace framework in Washington on 27 June 2025."
    },
    {
      id: "GNQ", m: "226", iso: "GQ", name: "Equatorial Guinea", short: "Eq. Guinea", adj: "Equatorial Guinean", region: "Africa",
      gov: "Presidential republic", leader: "Teodoro Obiang Nguema Mbasogo", role: "President",
      pop: 1.64, gdp: 12.8, growth: -5.8, def: 0.2, troops: 2.5, stability: 50,
      blocs: ["AU"],
      fact: "Equatorial Guinea's oil output continued to slide in 2025, deepening a recession in a country ruled by Teodoro Obiang since 1979."
    },
    {
      id: "ERI", m: "232", iso: "ER", name: "Eritrea", short: "Eritrea", adj: "Eritrean", region: "Africa",
      gov: "One-party state", leader: "Isaias Afwerki", role: "President",
      pop: 3.6, gdp: 2.7, growth: 2, def: 0.35, troops: 200, stability: 32,
      blocs: ["AU"],
      fact: "Eritrea kept its large conscript army mobilized amid tensions with Ethiopia over Red Sea access and remained one of the world's most closed economies in 2025."
    },
    {
      id: "SWZ", m: "748", iso: "SZ", name: "Eswatini", short: "Eswatini", adj: "Swazi", region: "Africa",
      gov: "Absolute monarchy", leader: "Mswati III", role: "King",
      pop: 1.25, gdp: 5.21, growth: 4.9, def: 0.15, troops: 3, stability: 58,
      blocs: ["AU"],
      fact: "Eswatini, Africa's last absolute monarchy, faced calls for democratic reform in 2025 while relying on South Africa for trade and on sugar and textile exports."
    },
    {
      id: "ETH", m: "231", iso: "ET", name: "Ethiopia", short: "Ethiopia", adj: "Ethiopian", region: "Africa",
      gov: "Federal parliamentary republic", leader: "Abiy Ahmed", role: "Prime Minister",
      pop: 135.5, gdp: 126, growth: 8, def: 0.6, troops: 162, stability: 40,
      blocs: ["BRICS", "AU"],
      fact: "Ethiopia joined BRICS in January 2024, secured a $3.4 billion IMF programme in 2024 and kept negotiating debt restructuring in 2025, while an insurgency in Amhara kept the country on edge."
    },
    {
      id: "GAB", m: "266", iso: "GA", name: "Gabon", short: "Gabon", adj: "Gabonese", region: "Africa",
      gov: "Military-led presidential republic", leader: "Brice Oligui Nguema", role: "President",
      pop: 2.31, gdp: 21.9, growth: 3.2, def: 0.35, troops: 6.5, stability: 50,
      blocs: ["AU"],
      fact: "Brice Oligui Nguema, who seized power in 2023, won an April 2025 presidential election and oversaw a new constitution, while oil revenues remained the economy's backbone."
    },
    {
      id: "GMB", m: "270", iso: "GM", name: "Gambia", short: "Gambia", adj: "Gambian", region: "Africa",
      gov: "Presidential republic", leader: "Adama Barrow", role: "President",
      pop: 2.86, gdp: 2.78, growth: 5.7, def: 0.05, troops: 1, stability: 58,
      blocs: ["AU"],
      fact: "Gambia's tourism and remittance-dependent economy grew steadily in 2025 as the country pursued transitional justice for crimes committed under former president Yahya Jammeh."
    },
    {
      id: "GHA", m: "288", iso: "GH", name: "Ghana", short: "Ghana", adj: "Ghanaian", region: "Africa",
      gov: "Presidential republic", leader: "John Dramani Mahama", role: "President",
      pop: 35.1, gdp: 76, growth: 4.3, def: 0.4, troops: 16, stability: 60,
      blocs: ["AU"],
      fact: "John Dramani Mahama returned to power in January 2025 after a landslide election win; his government kept Ghana in an IMF programme and pressed creditors to finish debt restructuring."
    },
    {
      id: "GIN", m: "324", iso: "GN", name: "Guinea", short: "Guinea", adj: "Guinean", region: "Africa",
      gov: "Military junta", leader: "Mamady Doumbouya", role: "President",
      pop: 15.8, gdp: 42.3, growth: 6.9, def: 0.55, troops: 16, stability: 38,
      blocs: ["AU"],
      fact: "Guinea's bauxite and iron ore boom, anchored by the Simandou project, drew billions in investment in 2025 while the junta delayed a return to civilian rule."
    },
    {
      id: "GNB", m: "624", iso: "GW", name: "Guinea-Bissau", short: "Guinea-Bissau", adj: "Bissau-Guinean", region: "Africa",
      gov: "Semi-presidential republic", leader: "Umaro Sissoco Embaló", role: "President",
      pop: 2.02, gdp: 2.66, growth: 5.8, def: 0.05, troops: 4.4, stability: 36,
      blocs: ["AU"],
      fact: "Guinea-Bissau's cashew-dependent economy remained fragile in 2025 as a power struggle between President Umaro Sissoco Embaló and the opposition-dominated parliament persisted."
    },
    {
      id: "KEN", m: "404", iso: "KE", name: "Kenya", short: "Kenya", adj: "Kenyan", region: "Africa",
      gov: "Presidential republic", leader: "William Ruto", role: "President",
      pop: 57.5, gdp: 113, growth: 5, def: 1.1, troops: 24, stability: 54,
      blocs: ["AU"],
      fact: "William Ruto's government kept Kenyan police deployed to the Haiti security mission in 2025 and faced Gen-Z-led protests over taxes and alleged abductions, while Nairobi courted Gulf investment."
    },
    {
      id: "LSO", m: "426", iso: "LS", name: "Lesotho", short: "Lesotho", adj: "Basotho", region: "Africa",
      gov: "Parliamentary constitutional monarchy", leader: "Sam Matekane", role: "Prime Minister",
      pop: 2.36, gdp: 2.77, growth: 1.5, def: 0.12, troops: 2, stability: 52,
      blocs: ["AU"],
      fact: "Lesotho's new water and energy deals with South Africa offered hope in 2025, but unemployment and political instability continued to haunt the mountain kingdom."
    },
    {
      id: "LBR", m: "430", iso: "LR", name: "Liberia", short: "Liberia", adj: "Liberian", region: "Africa",
      gov: "Presidential republic", leader: "Joseph Boakai", role: "President",
      pop: 5.73, gdp: 5.22, growth: 5.1, def: 0.25, troops: 4, stability: 50,
      blocs: ["AU"],
      fact: "Liberia's economy grew modestly in 2025 as President Joseph Boakai pursued anti-corruption drives and infrastructure deals while debt and poverty remained high."
    },
    {
      id: "LBY", m: "434", iso: "LY", name: "Libya", short: "Libya", adj: "Libyan", region: "Africa",
      gov: "Provisional government (divided)", leader: "Abdul Hamid Dbeibeh", role: "Prime Minister",
      pop: 7.46, gdp: 44.7, growth: 15.9, def: 3.5, troops: 30, stability: 32,
      blocs: ["AU"],
      fact: "Libya remained split between the UN-recognised government in Tripoli and a rival administration in the east in 2025, with oil blockades and foreign meddling stalling elections."
    },
    {
      id: "MDG", m: "450", iso: "MG", name: "Madagascar", short: "Madagascar", adj: "Malagasy", region: "Africa",
      gov: "Semi-presidential republic", leader: "Andry Rajoelina", role: "President",
      pop: 31.4, gdp: 19.5, growth: 3.1, def: 0.25, troops: 14, stability: 44,
      blocs: ["AU"],
      fact: "Madagascar's vanilla, nickel and cobalt exports drove modest growth in 2025 while a severe drought and cyclone damage kept food insecurity high."
    },
    {
      id: "MWI", m: "454", iso: "MW", name: "Malawi", short: "Malawi", adj: "Malawian", region: "Africa",
      gov: "Presidential republic", leader: "Lazarus Chakwera", role: "President",
      pop: 24.1, gdp: 15.1, growth: 2.5, def: 0.25, troops: 11, stability: 44,
      blocs: ["AU"],
      fact: "Malawi faced a worsening debt crisis and fuel shortages in 2025; President Lazarus Chakwera lost the September election to former president Peter Mutharika."
    },
    {
      id: "MLI", m: "466", iso: "ML", name: "Mali", short: "Mali", adj: "Malian", region: "Africa",
      gov: "Military junta", leader: "Assimi Goïta", role: "President",
      pop: 25.2, gdp: 31.2, growth: 4.9, def: 0.65, troops: 21, stability: 26,
      blocs: ["AU"],
      fact: "Mali's junta expelled UN peacekeepers and French forces, leaned on Russia's Africa Corps and formed the Alliance of Sahel States with Burkina Faso and Niger as jihadist violence spread in 2025."
    },
    {
      id: "MRT", m: "478", iso: "MR", name: "Mauritania", short: "Mauritania", adj: "Mauritanian", region: "Africa",
      gov: "Presidential republic", leader: "Mohamed Ould Ghazouani", role: "President",
      pop: 4.63, gdp: 12.6, growth: 3.6, def: 0.35, troops: 16, stability: 56,
      blocs: ["AU"],
      fact: "Mauritania's gas and iron ore projects attracted Gulf and Western investment in 2025, while President Mohamed Ould Ghazouani balanced ties with the Sahel juntas and the West."
    },
    {
      id: "MUS", m: "480", iso: "MU", name: "Mauritius", short: "Mauritius", adj: "Mauritian", region: "Africa",
      gov: "Parliamentary republic", leader: "Navin Ramgoolam", role: "Prime Minister",
      pop: 1.24, gdp: 16.1, growth: 3.2, def: 0.2, troops: 2.5, stability: 76,
      blocs: ["AU"],
      fact: "Mauritius's finance and tourism sectors grew steadily in 2025 under Navin Ramgoolam, who returned to power in November 2024, while the Chagos sovereignty deal with Britain moved forward."
    },
    {
      id: "MAR", m: "504", iso: "MA", name: "Morocco", short: "Morocco", adj: "Moroccan", region: "Africa",
      gov: "Parliamentary constitutional monarchy", leader: "Mohammed VI", role: "King",
      pop: 38.4, gdp: 166, growth: 3.2, def: 5, troops: 200, stability: 62,
      blocs: ["AU"],
      fact: "Morocco prepared to host the Africa Cup of Nations from December 2025 and co-host the 2030 World Cup, while King Mohammed VI's diplomacy kept the kingdom's territorial disputes and closer US ties at the centre of its agenda."
    },
    {
      id: "MOZ", m: "508", iso: "MZ", name: "Mozambique", short: "Mozambique", adj: "Mozambican", region: "Africa",
      gov: "Presidential republic", leader: "Daniel Chapo", role: "President",
      pop: 35.8, gdp: 23.6, growth: -0.2, def: 0.25, troops: 11, stability: 40,
      blocs: ["AU"],
      fact: "Daniel Chapo took office in January 2025 after a disputed October 2024 election and faced deadly protests, a debt crisis and an Islamist insurgency in Cabo Delgado."
    },
    {
      id: "NAM", m: "516", iso: "NA", name: "Namibia", short: "Namibia", adj: "Namibian", region: "Africa",
      gov: "Presidential republic", leader: "Netumbo Nandi-Ndaitwah", role: "President",
      pop: 3.06, gdp: 15.1, growth: 1.7, def: 0.45, troops: 10, stability: 58,
      blocs: ["AU"],
      fact: "Netumbo Nandi-Ndaitwah became Namibia's first woman president in March 2025; green hydrogen and oil discoveries raised hopes, but unemployment stayed high."
    },
    {
      id: "NER", m: "562", iso: "NE", name: "Niger", short: "Niger", adj: "Nigerien", region: "Africa",
      gov: "Military junta", leader: "Abdourahamane Tchiani", role: "President",
      pop: 29.1, gdp: 21.3, growth: 6.9, def: 0.35, troops: 11, stability: 30,
      blocs: ["AU"],
      fact: "Niger's junta expelled French and US troops, formed the Alliance of Sahel States and fought jihadist insurgents in 2025 while a Chinese-backed oil pipeline began exports."
    },
    {
      id: "NGA", m: "566", iso: "NG", name: "Nigeria", short: "Nigeria", adj: "Nigerian", region: "Africa",
      gov: "Federal presidential republic", leader: "Bola Tinubu", role: "President",
      pop: 237.5, gdp: 281, growth: 3, def: 3, troops: 135, stability: 46,
      blocs: ["AU"],
      fact: "Bola Tinubu's fuel-subsidy removal and naira float pushed inflation above 33% in 2024 before it eased in 2025; Nigeria was named a BRICS partner country in January 2025."
    },
    {
      id: "COG", m: "178", iso: "CG", name: "Republic of the Congo", short: "Congo", adj: "Congolese", region: "Africa",
      gov: "Presidential republic", leader: "Denis Sassou Nguesso", role: "President",
      pop: 6.49, gdp: 15.4, growth: 2.4, def: 0.3, troops: 10, stability: 46,
      blocs: ["AU"],
      fact: "Congo's oil-dependent economy struggled with debt and weak revenues in 2025 under Denis Sassou Nguesso, one of Africa's longest-serving presidents."
    },
    {
      id: "RWA", m: "646", iso: "RW", name: "Rwanda", short: "Rwanda", adj: "Rwandan", region: "Africa",
      gov: "Presidential republic", leader: "Paul Kagame", role: "President",
      pop: 14.2, gdp: 16.4, growth: 9.4, def: 0.45, troops: 33, stability: 60,
      blocs: ["AU"],
      fact: "Paul Kagame won a fourth term in July 2024; in 2025 Rwanda faced international pressure over its role in eastern DR Congo and signed a US-mediated peace deal in June."
    },
    {
      id: "SEN", m: "686", iso: "SN", name: "Senegal", short: "Senegal", adj: "Senegalese", region: "Africa",
      gov: "Presidential republic", leader: "Bassirou Diomaye Faye", role: "President",
      pop: 19.2, gdp: 37.1, growth: 6.7, def: 0.45, troops: 14, stability: 62,
      blocs: ["AU"],
      fact: "President Bassirou Diomaye Faye and Prime Minister Ousmane Sonko pressed a sovereignty agenda in 2025, renegotiating oil and fishing contracts while offshore energy projects lifted growth."
    },
    {
      id: "SYC", m: "690", iso: "SC", name: "Seychelles", short: "Seychelles", adj: "Seychellois", region: "Africa",
      gov: "Presidential republic", leader: "Wavel Ramkalawan", role: "President",
      pop: 0.12, gdp: 2.33, growth: 5.8, def: 0.05, troops: 0.5, stability: 76,
      blocs: ["AU"],
      fact: "Seychelles' high-income tourism economy grew strongly in 2025 as the government pursued marine conservation and debt-for-nature swaps."
    },
    {
      id: "SLE", m: "694", iso: "SL", name: "Sierra Leone", short: "Sierra Leone", adj: "Sierra Leonean", region: "Africa",
      gov: "Presidential republic", leader: "Julius Maada Bio", role: "President",
      pop: 8.82, gdp: 7.71, growth: 4.8, def: 0.15, troops: 9, stability: 46,
      blocs: ["AU"],
      fact: "Sierra Leone's economy improved in 2025 after an IMF programme and a mining revival, though the disputed 2023 election and high food prices kept tensions alive."
    },
    {
      id: "SOM", m: "706", iso: "SO", name: "Somalia", short: "Somalia", adj: "Somali", region: "Africa",
      gov: "Federal parliamentary republic", leader: "Hassan Sheikh Mohamud", role: "President",
      pop: 17, gdp: 13.2, growth: 3.1, def: 0.15, troops: 20, stability: 24,
      blocs: ["AU"],
      fact: "Somalia's federal government battled al-Shabaab and a political standoff over election plans in 2025 while Ethiopian and Egyptian troops jostled for influence ahead of the AU mission's end."
    },
    {
      id: "ZAF", m: "710", iso: "ZA", name: "South Africa", short: "South Africa", adj: "South African", region: "Africa",
      gov: "Parliamentary republic", leader: "Cyril Ramaphosa", role: "President",
      pop: 64.7, gdp: 423, growth: 1.4, def: 3, troops: 75, stability: 52,
      blocs: ["BRICS", "AU"],
      fact: "Cyril Ramaphosa's government of national unity held together and hosted the first G20 summit on African soil in Johannesburg in November 2025, which the US boycotted amid a bitter diplomatic rift."
    },
    {
      id: "SSD", m: "728", iso: "SS", name: "South Sudan", short: "South Sudan", adj: "South Sudanese", region: "Africa",
      gov: "Presidential republic", leader: "Salva Kiir Mayardit", role: "President",
      pop: 12.2, gdp: 5.54, growth: 8, def: 0.15, troops: 185, stability: 20,
      blocs: ["AU"],
      fact: "South Sudan's oil revenues collapsed after its export pipeline through Sudan was damaged by war, deepening a currency crisis in 2025 and inflaming tensions between Salva Kiir and Riek Machar."
    },
    {
      id: "SDN", m: "729", iso: "SD", name: "Sudan", short: "Sudan", adj: "Sudanese", region: "Africa",
      gov: "Military transitional council", leader: "Abdel Fattah al-Burhan", role: "Chairman of the Sovereignty Council",
      pop: 50.4, gdp: 36.5, growth: 0, def: 0.4, troops: 110, stability: 18,
      blocs: ["AU"],
      fact: "Sudan's civil war between the army and the Rapid Support Forces devastated Darfur and displaced more than ten million people by 2025; famine was declared in several areas as fighting reached Khartoum's outskirts."
    },
    {
      id: "STP", m: "678", iso: "ST", name: "São Tomé and Príncipe", short: "São Tomé & Príncipe", adj: "São Toméan", region: "Africa",
      gov: "Semi-presidential republic", leader: "Carlos Vila Nova", role: "President",
      pop: 0.24, gdp: 0.981, growth: 1, def: 0.02, troops: 0.3, stability: 62,
      blocs: ["AU"],
      fact: "São Tomé and Príncipe's cocoa and donor-funded economy grew slowly in 2025 while the country courted Gulf investment in its deep-water port."
    },
    {
      id: "TZA", m: "834", iso: "TZ", name: "Tanzania", short: "Tanzania", adj: "Tanzanian", region: "Africa",
      gov: "Presidential republic", leader: "Samia Suluhu Hassan", role: "President",
      pop: 70.5, gdp: 83, growth: 5.8, def: 0.8, troops: 27, stability: 58,
      blocs: ["AU"],
      fact: "Samia Suluhu Hassan won an October 2025 presidential election with an official tally above 97% amid protests and international criticism; her government promoted port, mining and energy projects."
    },
    {
      id: "TGO", m: "768", iso: "TG", name: "Togo", short: "Togo", adj: "Togolese", region: "Africa",
      gov: "Presidential republic", leader: "Faure Gnassingbé", role: "President",
      pop: 8.69, gdp: 11.9, growth: 6.3, def: 0.18, troops: 9, stability: 52,
      blocs: ["AU"],
      fact: "Togo's port of Lomé and cotton exports supported steady growth in 2025 as Faure Gnassingbé, in power since 2005, used a controversial 2024 constitutional overhaul to tighten his grip."
    },
    {
      id: "TUN", m: "788", iso: "TN", name: "Tunisia", short: "Tunisia", adj: "Tunisian", region: "Africa",
      gov: "Presidential republic", leader: "Kais Saied", role: "President",
      pop: 12.3, gdp: 57.3, growth: 2.7, def: 1.2, troops: 35, stability: 50,
      blocs: ["AU"],
      fact: "Kais Saied's sweeping 2021 power grab left Tunisia's democracy hollowed out by 2025, with the president jailing rivals while IMF loan talks stalled and migration pressure mounted."
    },
    {
      id: "UGA", m: "800", iso: "UG", name: "Uganda", short: "Uganda", adj: "Ugandan", region: "Africa",
      gov: "Presidential republic", leader: "Yoweri Museveni", role: "President",
      pop: 48, gdp: 66.5, growth: 6.7, def: 0.95, troops: 50, stability: 50,
      blocs: ["AU"],
      fact: "Uganda pressed ahead with the East African Crude Oil Pipeline in 2025 amid environmental protests, while President Yoweri Museveni's son Muhoozi Kainerugaba stirred succession talk."
    },
    {
      id: "ZMB", m: "894", iso: "ZM", name: "Zambia", short: "Zambia", adj: "Zambian", region: "Africa",
      gov: "Presidential republic", leader: "Hakainde Hichilema", role: "President",
      pop: 21.9, gdp: 28.7, growth: 3.8, def: 0.45, troops: 16, stability: 54,
      blocs: ["AU"],
      fact: "Zambia's copper output and debt restructuring lifted growth in 2025 under President Hakainde Hichilema, who prepared for elections in August 2026."
    },
    {
      id: "ZWE", m: "716", iso: "ZW", name: "Zimbabwe", short: "Zimbabwe", adj: "Zimbabwean", region: "Africa",
      gov: "Presidential republic", leader: "Emmerson Mnangagwa", role: "President",
      pop: 17.4, gdp: 58.3, growth: 8.3, def: 0.45, troops: 30, stability: 40,
      blocs: ["AU"],
      fact: "Zimbabwe's ZiG currency and gold-backed reserves steadied the economy in 2025 while President Emmerson Mnangagwa faced Western sanctions, drought and a succession fight with his vice-president."
    },
    // Oceania
    {
      id: "AUS", m: "036", iso: "AU", name: "Australia", short: "Australia", adj: "Australian", region: "Oceania",
      gov: "Federal parliamentary constitutional monarchy", leader: "Anthony Albanese", role: "Prime Minister",
      pop: 27.4, gdp: 1831, growth: 1.6, def: 33, troops: 58, stability: 84,
      blocs: ["USALLY", "ANZAC"],
      fact: "Anthony Albanese's Labor Party won a landslide on 3 May 2025; his government then advanced a world-first ban on social media for under-16s and pressed ahead with AUKUS submarine spending."
    },
    {
      id: "COK", m: "184", iso: "CK", name: "Cook Islands", short: "Cook Islands", adj: "Cook Islander", region: "Oceania",
      gov: "Parliamentary democracy (free association with New Zealand)", leader: "Mark Brown", role: "Prime Minister",
      pop: 0.015, gdp: 0.39, growth: 3, def: 0.005, troops: 0, stability: 86,
      blocs: [],
      fact: "The Cook Islands pressed ahead in 2025 with seabed-minerals exploration and a broader foreign policy under Prime Minister Mark Brown while retaining free association with New Zealand."
    },
    {
      id: "FSM", m: "583", iso: "FM", name: "Federated States of Micronesia", short: "Micronesia", adj: "Micronesian", region: "Oceania",
      gov: "Federal presidential republic", leader: "Wesley Simina", role: "President",
      pop: 0.076, gdp: 0.507, growth: 2.1, def: 0.005, troops: 0, stability: 72,
      blocs: ["USALLY"],
      fact: "The Federated States of Micronesia relied on US Compact funding and tuna revenues in 2025 while managing climate migration and negotiating a new Compact package."
    },
    {
      id: "FJI", m: "242", iso: "FJ", name: "Fiji", short: "Fiji", adj: "Fijian", region: "Oceania",
      gov: "Parliamentary republic", leader: "Sitiveni Rabuka", role: "Prime Minister",
      pop: 0.93, gdp: 6.23, growth: 2.5, def: 0.08, troops: 4, stability: 62,
      blocs: [],
      fact: "Fiji's tourism-led economy grew in 2025 while Prime Minister Sitiveni Rabuka managed tensions with China and a Pacific policing pact ahead of elections due in 2026."
    },
    {
      id: "KIR", m: "296", iso: "KI", name: "Kiribati", short: "Kiribati", adj: "Kiribati", region: "Oceania",
      gov: "Parliamentary republic", leader: "Taneti Maamau", role: "President",
      pop: 0.13, gdp: 0.349, growth: 4.3, def: 0.003, troops: 0, stability: 68,
      blocs: [],
      fact: "Kiribati's vast Pacific exclusive economic zone and climate vulnerability shaped 2025 as President Taneti Maamau maintained close ties with China while relying on fishing licence revenues."
    },
    {
      id: "MHL", m: "584", iso: "MH", name: "Marshall Islands", short: "Marshall Islands", adj: "Marshallese", region: "Oceania",
      gov: "Parliamentary republic", leader: "Hilda Heine", role: "President",
      pop: 0.038, gdp: 0.303, growth: 1.8, def: 0.005, troops: 0, stability: 70,
      blocs: ["USALLY"],
      fact: "The Marshall Islands remained one of the world's most climate-exposed states in 2025, pressing the US over nuclear-test legacy claims under the Compact of Free Association."
    },
    {
      id: "NRU", m: "520", iso: "NR", name: "Nauru", short: "Nauru", adj: "Nauruan", region: "Oceania",
      gov: "Parliamentary republic", leader: "David Adeang", role: "President",
      pop: 0.012, gdp: 0.176, growth: 2.2, def: 0.002, troops: 0, stability: 66,
      blocs: [],
      fact: "Nauru's economy was sustained in 2025 by the Australian-funded Regional Processing Centre and a deep-sea mining push that drew environmental warnings."
    },
    {
      id: "NZL", m: "554", iso: "NZ", name: "New Zealand", short: "New Zealand", adj: "New Zealand", region: "Oceania",
      gov: "Parliamentary constitutional monarchy", leader: "Christopher Luxon", role: "Prime Minister",
      pop: 5.3, gdp: 252, growth: 1.6, def: 3, troops: 9, stability: 86,
      blocs: ["ANZAC"],
      fact: "Christopher Luxon's coalition defeated the Treaty Principles Bill in April 2025 after mass protests and cut public-sector spending, while resetting foreign policy toward the Pacific."
    },
    {
      id: "PLW", m: "585", iso: "PW", name: "Palau", short: "Palau", adj: "Palauan", region: "Oceania",
      gov: "Presidential republic", leader: "Surangel Whipps Jr.", role: "President",
      pop: 0.018, gdp: 0.352, growth: 6, def: 0.003, troops: 0, stability: 78,
      blocs: ["USALLY"],
      fact: "Palau's tourism and US Compact funding supported the economy in 2025 as it maintained a marine sanctuary and allowed expanded US radar and drone deployments."
    },
    {
      id: "PNG", m: "598", iso: "PG", name: "Papua New Guinea", short: "Papua New Guinea", adj: "Papua New Guinean", region: "Oceania",
      gov: "Parliamentary constitutional monarchy", leader: "James Marape", role: "Prime Minister",
      pop: 10.4, gdp: 33.1, growth: 6.2, def: 0.15, troops: 4, stability: 48,
      blocs: [],
      fact: "Papua New Guinea's resource-driven economy grew solidly in 2025 as the government courted new LNG investment, while tribal violence and a US-China security rivalry intensified."
    },
    {
      id: "WSM", m: "882", iso: "WS", name: "Samoa", short: "Samoa", adj: "Samoan", region: "Oceania",
      gov: "Parliamentary republic", leader: "Fiamē Naomi Mataʻafa", role: "Prime Minister",
      pop: 0.21, gdp: 1.29, growth: 4.2, def: 0.01, troops: 0, stability: 76,
      blocs: [],
      fact: "Samoa's tourism and remittances held up in 2025 while Prime Minister Fiamē Naomi Mataʻafa's government balanced ties with China, Australia and New Zealand."
    },
    {
      id: "SLB", m: "090", iso: "SB", name: "Solomon Islands", short: "Solomon Islands", adj: "Solomon Islander", region: "Oceania",
      gov: "Parliamentary constitutional monarchy", leader: "Jeremiah Manele", role: "Prime Minister",
      pop: 0.8, gdp: 1.73, growth: 3.6, def: 0.02, troops: 0.5, stability: 52,
      blocs: [],
      fact: "Solomon Islands' 2024 security pact with China shadowed 2025 as Prime Minister Jeremiah Manele balanced ties with Australia and hosted the Pacific Islands Forum in Honiara."
    },
    {
      id: "TON", m: "776", iso: "TO", name: "Tonga", short: "Tonga", adj: "Tongan", region: "Oceania",
      gov: "Parliamentary constitutional monarchy", leader: "'Aisake Eke", role: "Prime Minister",
      pop: 0.099, gdp: 0.692, growth: 4.4, def: 0.02, troops: 0.6, stability: 74,
      blocs: [],
      fact: "Tonga's new prime minister, 'Aisake Eke, took office in January 2025 facing high debt, a slow volcanic-ash recovery and a growing climate-migration dilemma."
    },
    {
      id: "TUV", m: "798", iso: "TV", name: "Tuvalu", short: "Tuvalu", adj: "Tuvaluan", region: "Oceania",
      gov: "Parliamentary constitutional monarchy", leader: "Feleti Teo", role: "Prime Minister",
      pop: 0.01, gdp: 0.07, growth: 5.2, def: 0.002, troops: 0, stability: 74,
      blocs: [],
      fact: "Tuvalu began rolling out the Falepili Union with Australia in 2025, offering climate-resilient mobility to its 10,000 citizens as sea-level rise threatened the atoll nation's future."
    },
    {
      id: "VUT", m: "548", iso: "VU", name: "Vanuatu", short: "Vanuatu", adj: "Vanuatuan", region: "Oceania",
      gov: "Parliamentary republic", leader: "Jotham Napat", role: "Prime Minister",
      pop: 0.33, gdp: 1.31, growth: 3.7, def: 0.02, troops: 0.6, stability: 54,
      blocs: [],
      fact: "Vanuatu's parliament elected Jotham Napat as prime minister in February 2025 after a snap election, while the country pursued a landmark climate justice opinion at the ICJ and recovered from a 2024 earthquake."
    }
  ];

  const laws = [
    {
      id: "tax", title: "Tax Reform Act", icon: "scale", tag: "FISCAL",
      blurb: "Broaden the base and streamline the tax code to refill the treasury.",
      costPc: 24, costGdpPct: 0.20,
      effects: ["Treasury +0.5% of GDP", "Growth +0.2 pp/yr", "Approval −7", "Stability −2"]
    },
    {
      id: "health", title: "Universal Healthcare Act", icon: "heart", tag: "SOCIAL",
      blurb: "Expand public coverage and cap out-of-pocket costs.",
      costPc: 28, costGdpPct: 0.45,
      effects: ["Approval +10", "Stability +4", "Growth −0.05 pp/yr"]
    },
    {
      id: "military", title: "Military Modernization Act", icon: "shield", tag: "DEFENCE",
      blurb: "Fund new equipment, cyber defences and a larger professional force.",
      costPc: 26, costGdpPct: 0.60,
      effects: ["Military +4% now", "Military growth +1.5 pp/yr", "Stability +2", "Approval −2"]
    },
    {
      id: "trade", title: "Free Trade & Investment Act", icon: "trade", tag: "ECONOMY",
      blurb: "Open markets, court foreign capital and lock in export deals.",
      costPc: 24, costGdpPct: 0.10,
      effects: ["Growth +0.4 pp/yr", "+6 relations with all nations", "Approval −3"]
    },
    {
      id: "education", title: "Education & Skills Act", icon: "book", tag: "SOCIAL",
      blurb: "Invest in schools, technical training and research universities.",
      costPc: 26, costGdpPct: 0.50,
      effects: ["Growth +0.35 pp/yr", "Approval +7", "Stability +2"]
    },
    {
      id: "green", title: "Green Energy Act", icon: "leaf", tag: "ENERGY",
      blurb: "Modernise the grid, back renewables and cut fossil-fuel dependence.",
      costPc: 28, costGdpPct: 0.55,
      effects: ["Growth +0.15 pp/yr", "+5 relations with all nations", "Approval +4", "Stability +2"]
    },
    {
      id: "security", title: "Public Order & Border Act", icon: "lock", tag: "INTERIOR",
      blurb: "Tighten borders, expand policing and crack down on unrest.",
      costPc: 22, costGdpPct: 0.25,
      effects: ["Stability +8", "Approval +3", "Growth −0.1 pp/yr", "−3 relations with all nations"]
    },
    {
      id: "anticorruption", title: "Anti-Corruption Commission", icon: "search", tag: "REFORM",
      blurb: "Create an independent prosecutor and seize unexplained wealth.",
      costPc: 24, costGdpPct: 0.15,
      effects: ["Treasury +0.4% of GDP", "Approval +8", "Stability +3", "Political capital +8"]
    },
    {
      id: "emergency", title: "Emergency Powers Act", icon: "bolt", tag: "CRISIS",
      blurb: "Rule by decree, bypass parliament and silence dissent.",
      costPc: 10, costGdpPct: 0.00,
      effects: ["Political capital +28 (net +18)", "Stability −6", "Approval −10", "Growth −0.2 pp/yr"]
    },
    {
      id: "conscription", title: "Conscription & Reserve Act", icon: "users", tag: "DEFENCE",
      blurb: "Call up reservists and expand wartime recruitment.",
      costPc: 24, costGdpPct: 0.30,
      effects: ["Military +10% now", "Approval −6", "Stability −3", "Growth −0.1 pp/yr"]
    }
  ];

  const dilemmas = [
  {
    "id": "worldcup",
    "icon": "star",
    "title": "World Cup fever",
    "blurb": "FIFA invites your country to host the 2030 World Cup. Packed stadiums and a global TV audience await — along with a hefty bill.",
    "options": [
      {
        "label": "Host the tournament",
        "effects": {
          "approval": 9,
          "treasuryPct": -0.008,
          "relAll": 4,
          "growth": 0.2
        },
        "delay": 3,
        "later": {
          "growth": 0.15
        },
        "result": "The world watches your country shine. The stadiums are full and approval soars — though the finance ministry is quietly weeping."
      },
      {
        "label": "Co-host with a neighbour",
        "effects": {
          "approval": 4,
          "treasuryPct": -0.003,
          "relAll": 2
        },
        "delay": 2,
        "later": {
          "relAll": 2
        },
        "result": "A shared tournament keeps costs low and wins friends abroad."
      },
      {
        "label": "Skip the bid",
        "effects": {
          "approval": -3,
          "stability": 1,
          "treasuryPct": 0.002
        },
        "delay": 2,
        "later": {
          "approval": -1
        },
        "result": "The fans are disappointed, but the treasury keeps its money."
      }
    ]
  },
  {
    "id": "aigold",
    "icon": "spark",
    "title": "The AI gold rush",
    "blurb": "Startups in your capital unveil an AI model that beats every rival. Investors pile in — and regulators around the world are watching.",
    "options": [
      {
        "label": "Back it with public money",
        "effects": {
          "growth": 0.5,
          "treasuryPct": -0.004,
          "approval": 2
        },
        "delay": 2,
        "later": {
          "growth": 0.2
        },
        "result": "State-backed labs churn out chips and patents, and economists raise their growth forecasts."
      },
      {
        "label": "Tax the windfalls",
        "effects": {
          "treasuryPct": 0.006,
          "growth": -0.2,
          "approval": 3
        },
        "delay": 2,
        "later": {
          "growth": -0.15
        },
        "result": "The treasury swells. The founders grumble on television — quietly."
      },
      {
        "label": "Hands off — let it boom",
        "effects": {
          "growth": 0.25,
          "approval": -2,
          "stability": -1
        },
        "delay": 2,
        "later": {
          "stability": -1
        },
        "result": "The industry explodes, but a few controversies hand the opposition ammunition."
      }
    ]
  },
  {
    "id": "protests",
    "icon": "users",
    "title": "The streets are full",
    "blurb": "Hundreds of thousands march over the cost of living. The cameras are rolling and the mood is electric.",
    "options": [
      {
        "label": "Meet them and negotiate",
        "effects": {
          "approval": 6,
          "treasuryPct": -0.005,
          "stability": 2
        },
        "delay": 1,
        "later": {
          "treasuryPct": -0.002
        },
        "result": "You take the megaphone, face the crowd, and announce a price-relief package."
      },
      {
        "label": "Send in the riot police",
        "effects": {
          "stability": 3,
          "approval": -8,
          "relAll": -2
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "The squares empty by midnight. Foreign capitals issue stern statements."
      },
      {
        "label": "Dig in and wait",
        "effects": {
          "pc": 6,
          "approval": -3,
          "stability": -2
        },
        "delay": 2,
        "later": {
          "stability": -1
        },
        "result": "You push your legislative agenda through while the marchers camp outside. Your base applauds; the streets do not."
      }
    ]
  },
  {
    "id": "lithium",
    "icon": "bolt",
    "title": "White gold under your feet",
    "blurb": "Geologists strike a vast lithium deposit. Every carmaker on the planet wants it.",
    "options": [
      {
        "label": "Nationalise the mines",
        "effects": {
          "treasuryPct": 0.009,
          "growth": 0.15,
          "relAll": -2
        },
        "delay": 3,
        "later": {
          "treasuryPct": 0.003
        },
        "result": "State-owned lithium floods the treasury; foreign investors cry foul."
      },
      {
        "label": "Lease to global firms",
        "effects": {
          "treasuryPct": 0.004,
          "growth": 0.3,
          "relAll": 3,
          "approval": -3
        },
        "delay": 2,
        "later": {
          "growth": 0.1
        },
        "result": "Foreign capital arrives fast. So do environmental complaints."
      },
      {
        "label": "Leave it untouched",
        "effects": {
          "approval": 4,
          "stability": 1,
          "growth": -0.1
        },
        "delay": 2,
        "later": {
          "approval": 2
        },
        "result": "Conservationists cheer as your green credentials grow."
      }
    ]
  },
  {
    "id": "virus",
    "icon": "heart",
    "title": "A new bug in the air",
    "blurb": "A mystery respiratory virus is spreading through airports. The WHO wants answers — and quickly.",
    "options": [
      {
        "label": "National lockdown",
        "effects": {
          "stability": 2,
          "approval": -4,
          "growth": -0.35,
          "treasuryPct": -0.003
        },
        "delay": 2,
        "later": {
          "growth": 0.25
        },
        "result": "The curve flattens, but businesses and voters bristle at the restrictions."
      },
      {
        "label": "Targeted containment",
        "effects": {
          "treasuryPct": -0.004,
          "approval": 2,
          "stability": 1
        },
        "delay": 1,
        "later": {
          "approval": 1
        },
        "result": "Testing, tracing and a steady hand keep the outbreak contained."
      },
      {
        "label": "Downplay it",
        "effects": {
          "growth": 0.15,
          "approval": -5,
          "stability": -4
        },
        "delay": 2,
        "later": {
          "approval": -3,
          "stability": -2
        },
        "result": "Markets stay calm for a while — until the hospital wards tell a different story."
      }
    ]
  },
  {
    "id": "cyber",
    "icon": "lock",
    "title": "The grid goes dark",
    "blurb": "A sophisticated cyberattack freezes banks and power grids for 48 hours. Intelligence points abroad.",
    "options": [
      {
        "label": "Name and sanction the culprits",
        "effects": {
          "approval": 4,
          "stability": 1,
          "relAll": -3
        },
        "delay": 2,
        "later": {
          "relAll": -2
        },
        "result": "Your public attribution plays well at home and sends a clear signal abroad."
      },
      {
        "label": "Rebuild quietly",
        "effects": {
          "treasuryPct": -0.005,
          "stability": 2,
          "approval": -2
        },
        "delay": 2,
        "later": {
          "stability": 1
        },
        "result": "The systems come back up, but the opposition demands to know why it took so long."
      },
      {
        "label": "Build a cyber shield",
        "effects": {
          "treasuryPct": -0.006,
          "stability": 3,
          "growth": 0.15
        },
        "delay": 3,
        "later": {
          "stability": 2
        },
        "result": "A new cyber command is born. It is expensive, but the next attack never lands."
      }
    ]
  },
  {
    "id": "viral",
    "icon": "star",
    "title": "You are going viral",
    "blurb": "A video of you dancing at a national festival gets 300 million views overnight. World leaders are tagging you.",
    "options": [
      {
        "label": "Lean in — post another",
        "effects": {
          "approval": 6,
          "relAll": 4,
          "stability": -1
        },
        "delay": 2,
        "later": {
          "relAll": 2
        },
        "result": "Soft power surges; diplomats and teenagers alike are sharing the clip."
      },
      {
        "label": "Stay solemn and presidential",
        "effects": {
          "stability": 2,
          "approval": -2,
          "pc": 6
        },
        "delay": 2,
        "later": {
          "stability": 1
        },
        "result": "The clip fades, but the commentariat praises your dignity."
      },
      {
        "label": "Invite leaders to a dance summit",
        "effects": {
          "approval": 3,
          "relAll": 6,
          "treasuryPct": -0.002
        },
        "delay": 2,
        "later": {
          "relAll": 2
        },
        "result": "A cheesy diplomatic stunt — that somehow works. The photos are everywhere."
      }
    ]
  },
  {
    "id": "braingain",
    "icon": "book",
    "title": "They are coming home",
    "blurb": "Hundreds of your brightest scientists, lured by a new residency offer, are returning from abroad to start a research city.",
    "options": [
      {
        "label": "Fund the research city",
        "effects": {
          "growth": 0.4,
          "treasuryPct": -0.004,
          "approval": 2
        },
        "delay": 3,
        "later": {
          "growth": 0.3
        },
        "result": "Labs, patents and new firms spring up around the capital."
      },
      {
        "label": "Give them tax breaks only",
        "effects": {
          "growth": 0.2,
          "approval": 1,
          "treasuryPct": -0.001
        },
        "delay": 3,
        "later": {
          "growth": 0.15
        },
        "result": "A cheaper bet — with slower results."
      },
      {
        "label": "Match diaspora donations",
        "effects": {
          "growth": 0.25,
          "approval": 2,
          "treasuryPct": -0.002
        },
        "delay": 3,
        "later": {
          "growth": 0.2
        },
        "result": "Every public dollar unlocks private money from abroad; the research city rises faster."
      }
    ]
  },
  {
    "id": "energy",
    "icon": "bolt",
    "title": "Fuel prices explode",
    "blurb": "Global energy prices double overnight. Commuters are furious and truckers are blockading the motorways.",
    "options": [
      {
        "label": "Release strategic reserves",
        "effects": {
          "treasuryPct": -0.005,
          "approval": 4,
          "stability": 2
        },
        "delay": 2,
        "later": {
          "treasuryPct": -0.002
        },
        "result": "Pumps stay open and tempers cool — at a cost to the exchequer."
      },
      {
        "label": "Cap pump prices",
        "effects": {
          "approval": 5,
          "growth": -0.3,
          "treasuryPct": -0.002
        },
        "delay": 2,
        "later": {
          "treasuryPct": -0.002
        },
        "result": "Drivers cheer, but energy firms warn of shortages."
      },
      {
        "label": "Let the market decide",
        "effects": {
          "treasuryPct": 0.003,
          "approval": -6,
          "stability": -2
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "Higher prices fill the treasury as your poll numbers slide."
      }
    ]
  },
  {
    "id": "moon",
    "icon": "target",
    "title": "Back to the Moon",
    "blurb": "Your space agency unveils a crewed lunar mission. Parliament is split — and the world is watching.",
    "options": [
      {
        "label": "Go for it",
        "effects": {
          "growth": 0.3,
          "approval": 4,
          "relAll": 2,
          "treasuryPct": -0.006
        },
        "delay": 3,
        "later": {
          "approval": 3,
          "growth": 0.1
        },
        "result": "A national triumph in the making: engineers, schools and headline writers are all fired up."
      },
      {
        "label": "Uncrewed probes only",
        "effects": {
          "growth": 0.15,
          "approval": 1,
          "treasuryPct": -0.002
        },
        "delay": 2,
        "later": {
          "growth": 0.1
        },
        "result": "Cheaper, safer and still full of data."
      },
      {
        "label": "Cancel and spend at home",
        "effects": {
          "approval": 2,
          "stability": 1,
          "treasuryPct": 0.002,
          "growth": -0.1
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "Roads get fixed; dreamers grumble."
      }
    ]
  },
  {
    "id": "w_offensive",
    "icon": "swords",
    "title": "Break the deadlock",
    "blurb": "The front has barely moved for weeks. Your generals lay two plans on the table — and a warning about the cost of both.",
    "options": [
      {
        "label": "Order a general offensive",
        "effects": {
          "warPush": 9,
          "approval": -4,
          "treasuryPct": -0.005
        },
        "delay": 2,
        "later": {
          "approval": -3,
          "stability": -1
        },
        "result": "Artillery thunders before dawn as your divisions surge forward. The front bends — and the casualty lists grow."
      },
      {
        "label": "Hold the line and dig in",
        "effects": {
          "warPush": 1,
          "stability": 2,
          "growth": -0.15
        },
        "delay": 2,
        "later": {
          "growth": 0.15
        },
        "result": "Sandbags and bunkers replace bayonets. The line holds, though the economy slows."
      },
      {
        "label": "Probe attacks along the flank",
        "effects": {
          "warPush": 4,
          "approval": 1,
          "treasuryPct": -0.002
        },
        "delay": 1,
        "later": {
          "approval": 2
        },
        "result": "Small units test the enemy's edge all night. A weakness appears on the eastern flank."
      }
    ],
    "war": true
  },
  {
    "id": "w_peace",
    "icon": "chat",
    "title": "A secret peace feeler",
    "blurb": "A neutral envoy slips into your capital with a ceasefire offer from the enemy — just as your army spots a weakness in their line.",
    "options": [
      {
        "label": "Reject it and press the attack",
        "effects": {
          "warPush": 7,
          "approval": -2,
          "relAll": -1
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "You tear up the envelope and order the advance to continue. The guns do not stop."
      },
      {
        "label": "Explore the offer quietly",
        "effects": {
          "warPush": -4,
          "approval": 2,
          "stability": 2
        },
        "delay": 2,
        "later": {
          "stability": 1
        },
        "result": "Talks buy time and calm the home front, but your generals grumble that the moment is slipping away."
      },
      {
        "label": "Leak the offer to the press",
        "effects": {
          "approval": 5,
          "warPush": -2,
          "stability": -1
        },
        "delay": 1,
        "later": {
          "approval": -2
        },
        "result": "The story runs on every front page: 'Enemy sues for peace'. Voters cheer; the front line pauses to read."
      }
    ],
    "war": true
  },
  {
    "id": "w_war_economy",
    "icon": "coins",
    "title": "Tanks or butter",
    "blurb": "Factories are switching to shells and armoured vehicles. Unions demand higher wages as shelves grow thin.",
    "options": [
      {
        "label": "Total war economy",
        "effects": {
          "warPush": 7,
          "growth": -0.3,
          "approval": -3
        },
        "delay": 2,
        "later": {
          "growth": -0.2
        },
        "result": "Every factory works for the front. Output soars, but shortages spread through the shops."
      },
      {
        "label": "Launch a war bonds drive",
        "effects": {
          "treasuryPct": 0.005,
          "warPush": 2,
          "approval": -1
        },
        "delay": 2,
        "later": {
          "treasuryPct": -0.003
        },
        "result": "Patriotic bond posters cover every station. The money arrives now; the debts arrive later."
      },
      {
        "label": "Keep the factories civilian",
        "effects": {
          "growth": 0.2,
          "approval": 2,
          "warPush": -3
        },
        "delay": 2,
        "later": {
          "growth": 0.1
        },
        "result": "Shelves stay full and voters are content — but the front complains of empty depots."
      }
    ],
    "war": true
  },
  {
    "id": "w_media",
    "icon": "send",
    "title": "Reporters at the front",
    "blurb": "Foreign correspondents demand access to the front line. What they see will shape how the world sees this war.",
    "options": [
      {
        "label": "Embed them with the troops",
        "effects": {
          "approval": 2,
          "relAll": 3,
          "warPush": -1
        },
        "delay": 2,
        "later": {
          "relAll": 2
        },
        "result": "Grainy footage of your soldiers wins sympathy abroad — and hands the enemy a few clues."
      },
      {
        "label": "Stage a victory rally",
        "effects": {
          "approval": 5,
          "warPush": 1,
          "treasuryPct": -0.002
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "Flags, fireworks and a stirring speech fill the screens. The footage feels heroic — for now."
      },
      {
        "label": "Expel the foreign press",
        "effects": {
          "stability": 2,
          "approval": -2,
          "relAll": -3
        },
        "delay": 2,
        "later": {
          "relAll": -2
        },
        "result": "The cameras leave the capital. Control tightens at home; the world hears only the enemy's version."
      }
    ],
    "war": true
  },
  {
    "id": "w_pow",
    "icon": "users",
    "title": "Prisoners of war",
    "blurb": "Thousands of enemy prisoners are crowding makeshift camps. The Red Cross is watching.",
    "options": [
      {
        "label": "Exchange them for your troops",
        "effects": {
          "approval": 3,
          "warPush": 2,
          "treasuryPct": -0.002
        },
        "delay": 2,
        "later": {
          "approval": 2
        },
        "result": "Buses of ragged soldiers cross the line at dawn. Families weep on both sides of the border."
      },
      {
        "label": "Put them to work",
        "effects": {
          "growth": 0.2,
          "treasuryPct": 0.002,
          "relAll": -4
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "Prison labour fills the farms and workshops. Foreign capitals call it a scandal."
      },
      {
        "label": "Release them as goodwill",
        "effects": {
          "approval": 2,
          "relAll": 4,
          "warPush": -3
        },
        "delay": 2,
        "later": {
          "relAll": 2
        },
        "result": "The empty camps become a diplomatic talking point. Your generals are furious."
      }
    ],
    "war": true
  },
  {
    "id": "w_strike",
    "icon": "alert",
    "title": "Strikes at home",
    "blurb": "Munitions workers have walked out over pay and safety. The front is running low on shells.",
    "options": [
      {
        "label": "Send the army to break the strike",
        "effects": {
          "warPush": 5,
          "approval": -5,
          "stability": -2
        },
        "delay": 2,
        "later": {
          "approval": -2,
          "stability": -1
        },
        "result": "Troops occupy the factories and the lines restart. The workers will not forget."
      },
      {
        "label": "Meet their demands",
        "effects": {
          "treasuryPct": -0.004,
          "approval": 4,
          "warPush": -1
        },
        "delay": 2,
        "later": {
          "approval": 2
        },
        "result": "Wages rise and the machines restart — at a price the treasury will feel for years."
      },
      {
        "label": "Ask for a patriotic pause",
        "effects": {
          "approval": 1,
          "stability": 2,
          "warPush": -2
        },
        "delay": 2,
        "later": {
          "stability": -2
        },
        "result": "The union agrees to return 'for the emergency'. The truce is fragile, and everyone knows it."
      }
    ],
    "war": true
  },
  {
    "id": "quake",
    "icon": "alert",
    "title": "The ground shakes",
    "blurb": "A massive earthquake strikes a coastal region. Rescuers are racing the clock and the cameras are rolling.",
    "options": [
      {
        "label": "Mobilize everything",
        "effects": {
          "approval": 5,
          "stability": 2,
          "treasuryPct": -0.007
        },
        "delay": 2,
        "later": {
          "growth": 0.1,
          "approval": 2
        },
        "result": "Troops, cranes and field hospitals pour into the region. The nation rallies behind the rescue."
      },
      {
        "label": "Accept foreign aid",
        "effects": {
          "treasuryPct": 0.003,
          "relAll": 3,
          "approval": -2
        },
        "delay": 2,
        "later": {
          "relAll": 1
        },
        "result": "Aid flights arrive from across the world, though critics grumble about accepting charity."
      },
      {
        "label": "Focus on the capital",
        "effects": {
          "treasuryPct": -0.003,
          "stability": 1,
          "approval": -3
        },
        "delay": 2,
        "later": {
          "stability": -1
        },
        "result": "You keep the response small and the books balanced. The coast remembers who came."
      }
    ]
  },
  {
    "id": "taxrevolt",
    "icon": "coins",
    "title": "Tax revolt",
    "blurb": "Shopkeepers hang banners reading 'Enough taxes'. The small-business lobby threatens a general strike.",
    "options": [
      {
        "label": "Cut taxes",
        "effects": {
          "approval": 5,
          "growth": 0.2,
          "treasuryPct": -0.005
        },
        "delay": 2,
        "later": {
          "treasuryPct": -0.002
        },
        "result": "Cash tills ring more cheerfully and small firms breathe easy — for now."
      },
      {
        "label": "Simplify the tax code",
        "effects": {
          "growth": 0.15,
          "approval": 2,
          "pc": -4
        },
        "delay": 2,
        "later": {
          "growth": 0.1
        },
        "result": "A thicket of forms becomes one page. Businesses cheer; the bureaucracy fumes."
      },
      {
        "label": "Crack down on strikers",
        "effects": {
          "treasuryPct": 0.003,
          "approval": -5,
          "stability": -1
        },
        "delay": 2,
        "later": {
          "stability": -1
        },
        "result": "Tax collectors get new powers. The banners stay up, and so does the anger."
      }
    ]
  },
  {
    "id": "defector",
    "icon": "send",
    "title": "The defector's laptop",
    "blurb": "A senior scientist from a rival power slips across the border with a laptop full of secrets.",
    "options": [
      {
        "label": "Grant asylum",
        "effects": {
          "approval": 2,
          "growth": 0.2,
          "relAll": -2
        },
        "delay": 2,
        "later": {
          "growth": 0.15
        },
        "result": "The scientist disappears into a safe house, and your labs start asking questions."
      },
      {
        "label": "Send them home",
        "effects": {
          "relAll": 2,
          "approval": -2,
          "stability": 1
        },
        "delay": 2,
        "later": {
          "relAll": 1
        },
        "result": "A quiet handover at the border earns praise abroad — and headlines at home."
      },
      {
        "label": "Sell the secrets to the highest bidder",
        "effects": {
          "treasuryPct": 0.004,
          "relAll": -1,
          "approval": -2
        },
        "delay": 2,
        "later": {
          "relAll": -2
        },
        "result": "A shadowy auction fills the treasury and makes a few enemies."
      }
    ]
  },
  {
    "id": "drought",
    "icon": "leaf",
    "title": "The long drought",
    "blurb": "A brutal heatwave drains the reservoirs and wilts the harvest. Farmers are demanding action.",
    "options": [
      {
        "label": "Emergency imports and irrigation",
        "effects": {
          "approval": 3,
          "stability": 2,
          "treasuryPct": -0.005
        },
        "delay": 2,
        "later": {
          "growth": 0.1
        },
        "result": "Tankers and pumps reach the fields before the harvest is lost."
      },
      {
        "label": "Ration water",
        "effects": {
          "approval": -2,
          "stability": 1,
          "growth": -0.2
        },
        "delay": 2,
        "later": {
          "stability": 1
        },
        "result": "Long queues form at the standpipes. The reservoirs refill; tempers fray."
      },
      {
        "label": "Wait for the rains",
        "effects": {
          "treasuryPct": 0.002,
          "approval": -4,
          "stability": -2
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "You bet on the weather and save every penny. The forecast is not on your side."
      }
    ]
  },
  {
    "id": "census",
    "icon": "book",
    "title": "The census surprise",
    "blurb": "The new census reveals a rapidly ageing population — and deep regional divides.",
    "options": [
      {
        "label": "Raise pensions",
        "effects": {
          "approval": 5,
          "treasuryPct": -0.005
        },
        "delay": 2,
        "later": {
          "treasuryPct": -0.003
        },
        "result": "Retirees cheer from every balcony. The finance ministry reaches for the antacids."
      },
      {
        "label": "Open migration",
        "effects": {
          "growth": 0.3,
          "relAll": 2,
          "approval": -4
        },
        "delay": 2,
        "later": {
          "growth": 0.15
        },
        "result": "New arrivals fill the factories and schools. Not every voter welcomes them."
      },
      {
        "label": "Publish and ignore",
        "effects": {
          "pc": 4,
          "approval": -2,
          "stability": -1
        },
        "delay": 2,
        "later": {
          "approval": -1
        },
        "result": "You drop the thick report on the table and move on. The numbers will not move on."
      }
    ]
  },
  {
    "id": "inflation",
    "icon": "coins",
    "title": "Prices are biting",
    "blurb": "Inflation is climbing faster than wages. Shoppers are furious and economists are warning.",
    "options": [
      {
        "label": "Raise interest rates",
        "effects": {
          "growth": -0.3,
          "approval": -3,
          "treasuryPct": 0.002
        },
        "delay": 2,
        "later": {
          "growth": 0.2
        },
        "result": "Borrowing costs jump and growth slows. The medicine is bitter — and it works."
      },
      {
        "label": "Cap prices by decree",
        "effects": {
          "approval": 4,
          "growth": -0.25
        },
        "delay": 2,
        "later": {
          "growth": -0.15
        },
        "result": "Price tags freeze; queues form. The economists warn the shortage will come next."
      },
      {
        "label": "Tough it out",
        "effects": {
          "growth": 0.2,
          "approval": -4,
          "stability": -2
        },
        "delay": 2,
        "later": {
          "approval": -2
        },
        "result": "You let the market run hot. Exports boom while households fume."
      }
    ]
  },
  {
    "id": "service",
    "icon": "users",
    "title": "A year of service",
    "blurb": "A generation of graduates faces a tough job market. The opposition proposes a year of national service.",
    "options": [
      {
        "label": "Launch national service",
        "effects": {
          "approval": 3,
          "stability": 2,
          "treasuryPct": -0.003
        },
        "delay": 2,
        "later": {
          "approval": 2
        },
        "result": "Camps fill with young recruits planting trees, coding and marching. It is popular."
      },
      {
        "label": "Fund apprenticeships",
        "effects": {
          "growth": 0.25,
          "approval": 1,
          "treasuryPct": -0.0035
        },
        "delay": 2,
        "later": {
          "growth": 0.1
        },
        "result": "Firms take on thousands of trainees; workshops are buzzing."
      },
      {
        "label": "Let graduates compete",
        "effects": {
          "treasuryPct": 0.002,
          "approval": -3,
          "stability": -1
        },
        "delay": 2,
        "later": {
          "stability": -1
        },
        "result": "A lean budget, a nervous generation, and a lot of unpaid internships."
      }
    ]
  },
  {
    "id": "refugees",
    "icon": "globe",
    "title": "The border fills",
    "blurb": "A neighbouring war sends a wave of refugees to your frontier. Camps are sprouting in the border towns.",
    "options": [
      {
        "label": "Open the border",
        "effects": {
          "relAll": 3,
          "approval": -3,
          "treasuryPct": -0.004
        },
        "delay": 2,
        "later": {
          "relAll": 2
        },
        "result": "Families cross into safety and the world takes notice — though border towns strain."
      },
      {
        "label": "Seal the border",
        "effects": {
          "stability": 2,
          "approval": 2,
          "relAll": -3
        },
        "delay": 2,
        "later": {
          "stability": 1
        },
        "result": "Razor wire goes up overnight. Border towns calm down; foreign capitals object."
      },
      {
        "label": "Build camps with foreign funding",
        "effects": {
          "treasuryPct": 0.002,
          "approval": 1,
          "relAll": 2,
          "stability": -1
        },
        "delay": 2,
        "later": {
          "stability": 1
        },
        "result": "Aid money arrives with the tents. You look competent, and the crisis is contained."
      }
    ]
  }
];

  const headlines = [
    "AI investment booms while new tariff walls reshape global trade.",
    "Climate summit ends without a binding deal as heat records fall again.",
    "Major navies hold their largest exercises since the Cold War.",
    "Debt worries spread across emerging markets as borrowing costs rise.",
    "The UN warns that the post-2025 security order is eroding.",
    "Global arms spending hits a post-Cold War high.",
    "Border incidents multiply as diplomats scramble to contain them.",
    "Defence ministries draft emergency plans; analysts warn upheaval is near.",
    "Final year of the mandate: the world holds its breath."
  ];

  root.MANDATE_DATA = { countries: countries, laws: laws, headlines: headlines, dilemmas: dilemmas };
})(typeof window !== "undefined" ? window : globalThis);
