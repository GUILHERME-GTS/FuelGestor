/**
 * FUELGESTOR — BANCO DE DADOS LOCAL (DATA)
 * Contém a base de veículos (capacidade de tanque) e divisões regionais.
 */

// ═══ 1. BASE DE VEÍCULOS AMPLIADA ═══
window.CARROS_DB = {
  "Chevrolet": {
    "Onix": { "2019": 44, "2020": 44, "2021": 44, "2022": 44, "2023": 44, "2024": 44, "2025": 44 },
    "Prisma": { "2013": 54, "2014": 54, "2015": 54, "2016": 54, "2017": 54, "2018": 54, "2019": 54 },
    "Celta": { "2002": 47, "2003": 47, "2004": 47, "2005": 47, "2006": 54, "2007": 54, "2008": 54, "2009": 54, "2010": 54, "2011": 54, "2012": 54, "2013": 54, "2014": 54, "2015": 54 },
    "Corsa": { "2000": 46, "2001": 46, "2002": 44, "2003": 44, "2004": 44, "2005": 44, "2006": 44, "2007": 44, "2008": 44, "2009": 44, "2010": 44, "2011": 44, "2012": 44 },
    "Astra": { "2005": 52, "2006": 52, "2007": 52, "2008": 52, "2009": 52, "2010": 52, "2011": 52 },
    "Vectra": { "2006": 52, "2007": 52, "2008": 52, "2009": 52, "2010": 52, "2011": 52 },
    "Cruze": { "2015": 60, "2016": 60, "2017": 52, "2018": 52, "2019": 52, "2020": 52, "2021": 52, "2022": 52, "2023": 52 },
    "Tracker": { "2021": 44, "2022": 44, "2023": 44, "2024": 49, "2025": 49 },
    "Spin": { "2015": 53, "2016": 53, "2017": 53, "2018": 53, "2019": 53, "2020": 53, "2021": 53, "2022": 53, "2023": 53, "2024": 53 },
    "S10": { "2015": 76, "2016": 76, "2017": 76, "2018": 76, "2019": 76, "2020": 76, "2021": 76, "2022": 76, "2023": 76, "2024": 76 }
  },
  "Volkswagen": {
    "Gol": { "2005": 50, "2006": 50, "2007": 50, "2008": 50, "2009": 55, "2010": 55, "2011": 55, "2012": 55, "2013": 55, "2014": 55, "2015": 55, "2016": 55, "2017": 55, "2018": 55, "2019": 55, "2020": 55, "2021": 55, "2022": 55, "2023": 55 },
    "Fox": { "2005": 50, "2006": 50, "2007": 50, "2008": 50, "2009": 50, "2010": 50, "2011": 50, "2012": 50, "2013": 50, "2014": 50, "2015": 50, "2016": 50, "2017": 50, "2018": 50, "2019": 50, "2020": 50, "2021": 50 },
    "Polo": { "2010": 45, "2011": 45, "2012": 45, "2018": 52, "2019": 52, "2020": 52, "2021": 52, "2022": 52, "2023": 52, "2024": 52, "2025": 52 },
    "Voyage": { "2010": 55, "2011": 55, "2012": 55, "2015": 55, "2018": 55, "2019": 55, "2020": 55, "2021": 55, "2022": 55 },
    "T-Cross": { "2020": 49, "2021": 49, "2022": 49, "2023": 49, "2024": 49, "2025": 49 },
    "Nivus": { "2021": 52, "2022": 52, "2023": 52, "2024": 52, "2025": 52 },
    "Virtus": { "2018": 52, "2019": 52, "2020": 52, "2021": 52, "2022": 52, "2023": 52, "2024": 52 },
    "Jetta": { "2015": 55, "2016": 55, "2017": 55, "2018": 55, "2019": 50, "2020": 50, "2021": 50, "2022": 50, "2023": 50, "2024": 50 },
    "Golf": { "2014": 50, "2015": 50, "2016": 50, "2017": 50, "2018": 50, "2019": 50 },
    "Saveiro": { "2012": 55, "2015": 55, "2018": 55, "2019": 55, "2020": 55, "2021": 55, "2022": 55, "2023": 55, "2024": 55, "2025": 55 },
    "Amarok": { "2018": 80, "2019": 80, "2020": 80, "2021": 80, "2022": 80, "2023": 80, "2024": 80 }
  },
  "Fiat": {
    "Uno": { "2005": 50, "2008": 50, "2010": 48, "2011": 48, "2012": 48, "2013": 48, "2014": 48, "2015": 48, "2016": 48, "2017": 48, "2018": 48, "2019": 48, "2020": 48, "2021": 48 },
    "Palio": { "2004": 48, "2006": 48, "2008": 48, "2010": 48, "2012": 48, "2013": 48, "2014": 48, "2015": 48, "2016": 48, "2017": 48 },
    "Siena": { "2010": 48, "2012": 48, "2014": 48, "2015": 48, "2016": 48, "2018": 48 },
    "Argo": { "2018": 47, "2019": 47, "2020": 47, "2021": 47, "2022": 47, "2023": 47, "2024": 47, "2025": 47 },
    "Mobi": { "2017": 47, "2018": 47, "2019": 47, "2020": 47, "2021": 47, "2022": 47, "2023": 47, "2024": 47, "2025": 47 },
    "Cronos": { "2019": 47, "2020": 47, "2021": 47, "2022": 47, "2023": 47, "2024": 47 },
    "Punto": { "2010": 60, "2012": 60, "2014": 60, "2016": 60, "2017": 60 },
    "Fastback": { "2023": 47, "2024": 47, "2025": 47 },
    "Pulse": { "2022": 47, "2023": 47, "2024": 47, "2025": 47 },
    "Strada": { "2015": 58, "2018": 58, "2020": 55, "2021": 55, "2022": 55, "2023": 55, "2024": 55, "2025": 55 },
    "Toro": { "2018": 60, "2020": 60, "2021": 60, "2022": 60, "2023": 60, "2024": 60, "2025": 60 }
  },
  "Ford": {
    "Fiesta (Zetec Rocam)": { "2003": 54, "2004": 54, "2005": 54, "2006": 54, "2007": 54, "2008": 54, "2009": 54, "2010": 54, "2011": 54, "2012": 54, "2013": 54, "2014": 54 },
    "New Fiesta": { "2013": 51, "2014": 51, "2015": 51, "2016": 51, "2017": 51, "2018": 51, "2019": 51 },
    "Ka": { "2009": 45, "2011": 45, "2015": 51, "2016": 51, "2017": 51, "2018": 51, "2019": 51, "2020": 51, "2021": 51 },
    "Focus": { "2010": 55, "2012": 55, "2014": 55, "2015": 55, "2016": 55, "2017": 55, "2018": 55, "2019": 55 },
    "EcoSport": { "2010": 52, "2013": 52, "2015": 52, "2017": 52, "2018": 52, "2019": 52, "2020": 52, "2021": 52 },
    "Ranger": { "2015": 80, "2018": 80, "2020": 80, "2021": 80, "2022": 80, "2023": 80, "2024": 80, "2025": 80 }
  },
  "Hyundai": {
    "HB20": { "2013": 50, "2015": 50, "2017": 50, "2018": 50, "2019": 50, "2020": 50, "2021": 50, "2022": 50, "2023": 50, "2024": 50, "2025": 50 },
    "HB20S (Sedan)": { "2015": 50, "2018": 50, "2020": 50, "2022": 50, "2024": 50 },
    "Creta": { "2017": 55, "2018": 55, "2019": 55, "2020": 50, "2021": 50, "2022": 50, "2023": 50, "2024": 50, "2025": 50 },
    "Tucson": { "2012": 65, "2015": 65, "2018": 62, "2020": 54, "2022": 54, "2024": 54 },
    "i30": { "2010": 53, "2012": 53, "2014": 53, "2016": 53 }
  },
  "Toyota": {
    "Corolla": { "2012": 60, "2014": 60, "2016": 60, "2018": 60, "2019": 60, "2020": 50, "2021": 50, "2022": 50, "2023": 50, "2024": 50, "2025": 50 },
    "Yaris": { "2019": 42, "2020": 42, "2021": 42, "2022": 42, "2023": 42, "2024": 42, "2025": 42 },
    "Etios": { "2013": 45, "2015": 45, "2017": 45, "2018": 45, "2019": 45, "2020": 45, "2021": 45 },
    "Hilux": { "2015": 80, "2018": 80, "2020": 80, "2021": 80, "2022": 80, "2023": 80, "2024": 80, "2025": 80 },
    "SW4": { "2018": 80, "2020": 80, "2022": 80, "2024": 80 }
  },
  "Honda": {
    "Fit": { "2008": 42, "2010": 42, "2014": 40, "2015": 40, "2016": 40, "2017": 40, "2018": 40, "2019": 40, "2020": 40, "2021": 40 },
    "Civic": { "2008": 50, "2010": 50, "2012": 57, "2014": 57, "2016": 56, "2017": 56, "2018": 56, "2019": 56, "2020": 47, "2021": 47, "2022": 47, "2023": 47, "2024": 47 },
    "City": { "2012": 42, "2015": 46, "2018": 46, "2020": 46, "2021": 40, "2022": 40, "2023": 40, "2024": 40, "2025": 40 },
    "HR-V": { "2016": 50, "2018": 50, "2020": 50, "2021": 50, "2022": 50, "2023": 50, "2024": 50, "2025": 50 }
  },
  "Renault": {
    "Kwid": { "2018": 38, "2019": 38, "2020": 38, "2021": 38, "2022": 38, "2023": 38, "2024": 38, "2025": 38 },
    "Sandero": { "2012": 50, "2015": 50, "2017": 50, "2018": 50, "2019": 50, "2020": 50, "2021": 50, "2022": 50, "2023": 50 },
    "Logan": { "2012": 50, "2015": 50, "2018": 50, "2020": 50, "2021": 50, "2022": 50, "2023": 50 },
    "Duster": { "2015": 50, "2018": 50, "2020": 50, "2021": 50, "2022": 50, "2023": 50, "2024": 50, "2025": 50 },
    "Oroch": { "2018": 50, "2021": 50, "2023": 45, "2024": 45 }
  },
  "Nissan": {
    "March": { "2012": 41, "2014": 41, "2016": 41, "2018": 41, "2020": 41 },
    "Versa": { "2013": 41, "2016": 41, "2019": 41, "2021": 41, "2023": 41, "2024": 41, "2025": 41 },
    "Kicks": { "2017": 41, "2019": 41, "2021": 41, "2022": 41, "2023": 41, "2024": 41, "2025": 41 },
    "Sentra": { "2014": 52, "2017": 52, "2020": 52, "2023": 47, "2024": 47 }
  },
  "Citroën": {
    "C3": { "2010": 47, "2013": 55, "2016": 55, "2019": 55, "2023": 47, "2024": 47, "2025": 47 },
    "C4 Cactus": { "2019": 55, "2021": 55, "2022": 55, "2023": 55, "2024": 55 }
  },
  "Peugeot": {
    "208": { "2014": 55, "2017": 55, "2020": 55, "2021": 47, "2022": 47, "2023": 47, "2024": 47, "2025": 47 },
    "2008": { "2016": 55, "2019": 55, "2022": 55, "2024": 54, "2025": 54 }
  },
  "Jeep": {
    "Renegade": { "2016": 60, "2018": 60, "2020": 48, "2021": 48, "2022": 48, "2023": 48, "2024": 48, "2025": 48 },
    "Compass": { "2018": 60, "2020": 60, "2021": 60, "2022": 60, "2023": 60, "2024": 60, "2025": 60 }
  },
  "Mitsubishi": {
    "Lancer": { "2012": 59, "2014": 59, "2016": 59, "2018": 59, "2019": 59 },
    "ASX": { "2015": 60, "2018": 60, "2020": 60, "2021": 60 },
    "L200 Triton": { "2015": 75, "2018": 75, "2020": 75, "2022": 90, "2024": 90 }
  },
  "Caoa Chery": {
    "Tiggo 2": { "2019": 50, "2021": 50 },
    "Tiggo 5X": { "2020": 51, "2022": 51, "2024": 51 },
    "Tiggo 7": { "2021": 51, "2023": 51, "2024": 51 }
  },
  "Outro": {
    "Personalizado": { "2010": 45, "2012": 50, "2015": 55, "2018": 60, "2020": 50, "2022": 50, "2024": 50, "2026": 50 }
  }
};

// ═══ 2. BASE REGIONAL E ESTRATÉGICA DE MUNICÍPIOS BRASILEIROS ═══
window.ESTADOS_BR = {
  "AC": ["Rio Branco", "Cruzeiro do Sul", "Sena Madureira", "Tarauacá", "Feijó"],
  "AL": ["Maceió", "Arapiraca", "Palmeira dos Índios", "Rio Largo", "Penedo", "União dos Palmares"],
  "AP": ["Macapá", "Santana", "Laranjal do Jari", "Oiapoque", "Porto Grande"],
  "AM": ["Manaus", "Parintins", "Itacoatiara", "Manacapuru", "Coari", "Tabatinga", "Tefé"],
  "BA": ["Salvador", "Feira de Santana", "Vitória da Conquista", "Camaçari", "Juazeiro", "Itabuna", "Lauro de Freitas", "Ilhéus", "Jequié", "Teixeira de Freitas", "Porto Seguro", "Barreiras"],
  "CE": ["Fortaleza", "Caucaia", "Juazeiro do Norte", "Maracanaú", "Sobral", "Crato", "Itapipoca", "Maranguape"],
  "DF": ["Brasília", "Ceilândia", "Taguatinga", "Samambaia", "Plano Piloto", "Águas Claras", "Gama", "Guará"],
  "ES": ["Vitória", "Vila Velha", "Serra", "Cariacica", "Cachoeiro de Itapemirim", "Linhares", "Colatina", "São Mateus"],
  "GO": ["Goiânia", "Aparecida de Goiânia", "Anápolis", "Rio Verde", "Luziânia", "Águas Lindas de Goiás", "Valparaíso de Goiás", "Trindade", "Itumbiara", "Catalão", "Jataí"],
  "MA": ["São Luís", "Imperatriz", "Timon", "Caxias", "Codó", "Paço do Lumiar", "Açailândia", "Bacabal"],
  "MT": ["Cuiabá", "Várzea Grande", "Rondonópolis", "Sinop", "Sorriso", "Tangará da Serra", "Lucas do Rio Verde", "Barra do Garças"],
  "MS": ["Campo Grande", "Dourados", "Três Lagoas", "Corumbá", "Ponta Porã", "Naviraí", "Nova Andradina"],
  "MG": ["Belo Horizonte", "Uberlândia", "Contagem", "Juiz de Fora", "Betim", "Montes Claros", "Ribeirão das Neves", "Uberaba", "Governador Valadares", "Ipatinga", "Sete Lagoas", "Divinópolis", "Poços de Caldas", "Pouso Alegre"],
  "PA": ["Belém", "Ananindeua", "Santarém", "Marabá", "Parauapebas", "Castanhal", "Abaetetuba", "Altamira", "Tucuruí"],
  "PB": ["João Pessoa", "Campina Grande", "Santa Rita", "Patos", "Bayeux", "Sousa", "Cajazeiras"],
  "PR": ["Curitiba", "Londrina", "Maringá", "Ponta Grossa", "Cascavel", "São José dos Pinhais", "Foz do Iguaçu", "Colombo", "Guarapuava", "Paranaguá", "Apucarana", "Toledo", "Pinhais", "Campo Largo"],
  "PE": ["Recife", "Jaboatão dos Guararapes", "Olinda", "Caruaru", "Petrolina", "Paulista", "Cabo de Santo Agostinho", "Camaragibe", "Garanhuns", "Vitória de Santo Antão"],
  "PI": ["Teresina", "Parnaíba", "Picos", "Floriano", "Piripiri", "Campo Maior"],
  "RJ": ["Rio de Janeiro", "São Gonçalo", "Duque de Caxias", "Nova Iguaçu", "Niterói", "Campos dos Goytacazes", "Belford Roxo", "São João de Meriti", "Petrópolis", "Volta Redonda", "Macaé", "Cabo Frio", "Angra dos Reis", "Nova Friburgo"],
  "RN": ["Natal", "Mossoró", "Parnamirim", "São Gonçalo do Amarante", "Macaíba", "Caicó"],
  "RS": ["Porto Alegre", "Caxias do Sul", "Canoas", "Pelotas", "Santa Maria", "Gravataí", "Viamão", "Novo Hamburgo", "São Leopoldo", "Rio Grande", "Alvorada", "Passo Fundo", "Erechim", "Uruguaiana"],
  "RO": ["Porto Velho", "Ji-Paraná", "Ariquemes", "Vilhena", "Cacoal", "Guajará-Mirim"],
  "RR": ["Boa Vista", "Rorainópolis", "Caracaraí", "Mucajaí"],
  "SC": ["Florianópolis", "Joinville", "Blumenau", "São José", "Chapecó", "Criciúma", "Itajaí", "Jaraguá do Sul", "Lages", "Palhoça", "Balneário Camboriú", "Brusque", "Tubaráo"],
  "SP": [
    "São Paulo", "Campinas", "Guarulhos", "São Bernardo do Campo", "Santo André", "São José dos Campos", 
    "Osasco", "Ribeirão Preto", "Sorocaba", "Santos", "Mauá", "São José do Rio Preto", "Mogi das Cruzes", 
    "Diadema", "Jundiaí", "Piracicaba", "Carapicuíba", "Bauru", "Itaquaquecetuba", "São Vicente", 
    "Franca", "Praia Grande", "Guarujá", "Taubaté", "Limeira", "Suzano", "Embu das Artes", 
    "Taboão da Serra", "Sumaré", "Barueri", "Indaiatuba", "Cotia", "Marília", "Americana", 
    "Itapevi", "Araraquara", "Jacareí", "Hortolândia", "Presidente Prudente", "Ribeirão Pires",
    "Atibaia", "Bragança Paulista", "Jarinu", "Itatiba", "Campo Limpo Paulista", "Várzea Paulista", 
    "Amparo", "Itu", "Salto", "Vinhedo", "Valinhos", "Paulínia", "Pindamonhangaba", "Guaratinguetá"
  ],
  "SE": ["Aracaju", "Nossa Senhora do Socorro", "Lagarto", "Itabaiana", "São Cristóvão", "Estância"],
  "TO": ["Palmas", "Araguaína", "Gurupi", "Porto Nacional", "Paraíso do Tocantins"]
};