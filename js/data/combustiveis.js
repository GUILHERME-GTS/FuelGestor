/**
 * FUELGESTOR — TIPOS DE COMBUSTÍVEL, PREÇOS E MANUTENÇÕES
 * Tipos de combustível e preços médios de referência por região (R$/litro).
 * Valores baseados em médias aproximadas de mercado.
 */

window.COMBUSTIVEIS = [
  { id: "gasolina_comum", nome: "Gasolina Comum", icone: "⛽" },
  { id: "gasolina_aditivada", nome: "Gasolina Aditivada", icone: "⛽" },
  { id: "gasolina_premium", nome: "Gasolina Premium/Pódium", icone: "🏆" },
  { id: "etanol", nome: "Etanol", icone: "🌿" },
  { id: "diesel_s500", nome: "Diesel S500", icone: "🛢️" },
  { id: "diesel_s10", nome: "Diesel S10", icone: "🛢️" },
  { id: "gnv", nome: "GNV", icone: "💨" },
  { id: "arla32", nome: "Arla 32", icone: "💧" }
];

/** Preços médios de referência por estado (R$/litro ou m³ para GNV) */
window.PRECOS_MEDIOS = {
  // SUDESTE
  "SP": { gasolina_comum: 5.69, gasolina_aditivada: 5.89, gasolina_premium: 6.79, etanol: 3.59, diesel_s500: 5.69, diesel_s10: 5.89, gnv: 4.19, arla32: 3.49 },
  "RJ": { gasolina_comum: 6.09, gasolina_aditivada: 6.29, gasolina_premium: 7.19, etanol: 4.09, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.59, arla32: 3.59 },
  "MG": { gasolina_comum: 5.79, gasolina_aditivada: 5.99, gasolina_premium: 6.89, etanol: 3.79, diesel_s500: 5.79, diesel_s10: 5.99, gnv: 4.29, arla32: 3.39 },
  "ES": { gasolina_comum: 5.99, gasolina_aditivada: 6.19, gasolina_premium: 7.09, etanol: 4.19, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.49, arla32: 3.49 },

  // SUL
  "PR": { gasolina_comum: 5.89, gasolina_aditivada: 6.09, gasolina_premium: 6.99, etanol: 3.89, diesel_s500: 5.69, diesel_s10: 5.89, gnv: 4.39, arla32: 3.29 },
  "RS": { gasolina_comum: 5.99, gasolina_aditivada: 6.19, gasolina_premium: 7.09, etanol: 4.29, diesel_s500: 5.79, diesel_s10: 5.99, gnv: 4.49, arla32: 3.39 },
  "SC": { gasolina_comum: 5.99, gasolina_aditivada: 6.19, gasolina_premium: 7.09, etanol: 4.19, diesel_s500: 5.79, diesel_s10: 5.99, gnv: 4.49, arla32: 3.39 },

  // CENTRO-OESTE
  "DF": { gasolina_comum: 5.79, gasolina_aditivada: 5.99, gasolina_premium: 6.89, etanol: 3.89, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.39, arla32: 3.49 },
  "GO": { gasolina_comum: 5.69, gasolina_aditivada: 5.89, gasolina_premium: 6.79, etanol: 3.69, diesel_s500: 5.79, diesel_s10: 5.99, gnv: 4.29, arla32: 3.49 },
  "MT": { gasolina_comum: 5.89, gasolina_aditivada: 6.09, gasolina_premium: 6.99, etanol: 3.59, diesel_s500: 5.99, diesel_s10: 6.19, gnv: 4.39, arla32: 3.59 },
  "MS": { gasolina_comum: 5.79, gasolina_aditivada: 5.99, gasolina_premium: 6.89, etanol: 3.79, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.39, arla32: 3.59 },

  // NORDESTE
  "BA": { gasolina_comum: 6.19, gasolina_aditivada: 6.39, gasolina_premium: 7.29, etanol: 4.39, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.59, arla32: 3.49 },
  "CE": { gasolina_comum: 6.29, gasolina_aditivada: 6.49, gasolina_premium: 7.39, etanol: 4.59, diesel_s500: 6.09, diesel_s10: 6.29, gnv: 4.69, arla32: 3.59 },
  "PE": { gasolina_comum: 5.99, gasolina_aditivada: 6.19, gasolina_premium: 7.09, etanol: 4.29, diesel_s500: 5.79, diesel_s10: 5.99, gnv: 4.49, arla32: 3.49 },
  "RN": { gasolina_comum: 6.19, gasolina_aditivada: 6.39, gasolina_premium: 7.29, etanol: 4.49, diesel_s500: 5.99, diesel_s10: 6.19, gnv: 4.59, arla32: 3.49 },
  "PB": { gasolina_comum: 5.99, gasolina_aditivada: 6.19, gasolina_premium: 7.09, etanol: 4.19, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.49, arla32: 3.49 },
  "MA": { gasolina_comum: 5.89, gasolina_aditivada: 6.09, gasolina_premium: 6.99, etanol: 4.29, diesel_s500: 5.79, diesel_s10: 5.99, gnv: 4.39, arla32: 3.49 },
  "PI": { gasolina_comum: 6.09, gasolina_aditivada: 6.29, gasolina_premium: 7.19, etanol: 4.39, diesel_s500: 5.99, diesel_s10: 6.19, gnv: 4.49, arla32: 3.49 },
  "AL": { gasolina_comum: 6.09, gasolina_aditivada: 6.29, gasolina_premium: 7.19, etanol: 4.29, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.49, arla32: 3.49 },
  "SE": { gasolina_comum: 6.19, gasolina_aditivada: 6.39, gasolina_premium: 7.29, etanol: 4.39, diesel_s500: 5.99, diesel_s10: 6.19, gnv: 4.59, arla32: 3.49 },

  // NORTE
  "AM": { gasolina_comum: 6.49, gasolina_aditivada: 6.69, gasolina_premium: 7.59, etanol: 4.69, diesel_s500: 6.19, diesel_s10: 6.39, gnv: 4.79, arla32: 3.69 },
  "PA": { gasolina_comum: 6.39, gasolina_aditivada: 6.59, gasolina_premium: 7.49, etanol: 4.79, diesel_s500: 6.09, diesel_s10: 6.29, gnv: 4.69, arla32: 3.69 },
  "AC": { gasolina_comum: 6.79, gasolina_aditivada: 6.99, gasolina_premium: 7.89, etanol: 4.99, diesel_s500: 6.49, diesel_s10: 6.69, gnv: 4.99, arla32: 3.79 },
  "RO": { gasolina_comum: 6.29, gasolina_aditivada: 6.49, gasolina_premium: 7.39, etanol: 4.59, diesel_s500: 6.09, diesel_s10: 6.29, gnv: 4.69, arla32: 3.59 },
  "RR": { gasolina_comum: 6.59, gasolina_aditivada: 6.79, gasolina_premium: 7.69, etanol: 4.89, diesel_s500: 6.29, diesel_s10: 6.49, gnv: 4.89, arla32: 3.79 },
  "AP": { gasolina_comum: 6.29, gasolina_aditivada: 6.49, gasolina_premium: 7.39, etanol: 4.79, diesel_s500: 6.09, diesel_s10: 6.29, gnv: 4.69, arla32: 3.69 },
  "TO": { gasolina_comum: 6.19, gasolina_aditivada: 6.39, gasolina_premium: 7.29, etanol: 4.49, diesel_s500: 5.99, diesel_s10: 6.19, gnv: 4.59, arla32: 3.59 },

  // FALLBACK GERAL (Caso o usuário não selecione ou não tenha internet para atualizar)
  "DEFAULT": { gasolina_comum: 5.99, gasolina_aditivada: 6.19, gasolina_premium: 7.09, etanol: 4.09, diesel_s500: 5.89, diesel_s10: 6.09, gnv: 4.49, arla32: 3.49 }
};

/** Tipos de manutenção disponíveis */
window.MANUTENCOES_TIPOS = [
  { id: "oleo", nome: "Troca de Óleo", icone: "🛢️" },
  { id: "agua", nome: "Nível de Água (Arrefecimento)", icone: "💧" },
  { id: "pneus", nome: "Pneus (Calibragem/Troca)", icone: "🛞" },
  { id: "filtro_oleo", nome: "Filtro de Óleo", icone: "🔧" },
  { id: "filtro_ar", nome: "Filtro de Ar", icone: "🌬️" },
  { id: "filtro_combustivel", nome: "Filtro de Combustível", icone: "⛽" },
  { id: "freios", nome: "Freios (Pastilhas/Discos)", icone: "🛑" },
  { id: "bateria", nome: "Bateria", icone: "🔋" },
  { id: "correia", nome: "Correia Dentada / Corrente", icone: "⚙️" }, // Ajustado para incluir seu Rocam
  { id: "suspensao", nome: "Suspensão / Amortecedor", icone: "🛠️" },
  { id: "alinhamento", nome: "Alinhamento e Balanceamento", icone: "📐" },
  { id: "outro", nome: "Outro", icone: "🔩" }
];