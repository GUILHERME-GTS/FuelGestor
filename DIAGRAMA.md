# FuelGestor — Diagrama e Arquitetura do App

## Visão Geral

O **FuelGestor** é um Progressive Web App (PWA) para gestão de gastos com combustível. Funciona no **Android**, **iOS** (via "Adicionar à Tela Inicial") e **navegador web**, com dados salvos no **Firebase** (ou localmente em modo demo).

---

## Diagrama de Telas (Fluxo do Usuário)

```mermaid
flowchart TD
    A[📲 Instalar App PWA] --> B[TELA 1: Login + Região/Cidade]
    B --> C{Tem conta?}
    C -->|Não| D[Cadastro]
    D --> B
    C -->|Sim| E[TELA 2: Selecionar Carro]
    E --> F[Marca → Modelo → Ano]
    F --> G[Mostra capacidade do tanque]
    G --> H[TELA 3: Quilometragem]
    H --> I[Salva no Firebase]
    I --> J[🏠 HOME]

    J --> K[TELA 5: Abastecer]
    J --> L[TELA 4: Histórico]
    J --> M[🔧 Manutenção]
    J --> N[👤 Perfil]

    K --> O[Valor + Litros + KM]
    O --> P[Cálculo automático]
    P --> Q[km/L, R$ gasto, comparação preço médio]
    Q --> J

    J --> R[📷 IA Hodômetro]
    J --> S[📍 GPS + Postos Maps/Waze]
```

---

## Diagrama de Arquitetura (Código)

```mermaid
flowchart LR
    subgraph Frontend["🖥️ Frontend (HTML/CSS/JS)"]
        HTML[index.html<br/>Todas as telas]
        CSS[css/app.css<br/>Visual]
        APP[js/app.js<br/>Lógica principal]
        CALC[js/calculos.js<br/>Cálculos]
        PWA[js/pwa.js<br/>Instalação]
    end

    subgraph Dados["📦 Dados estáticos"]
        CARROS[js/data/carros.js<br/>Marcas e tanques]
        COMB[js/data/combustiveis.js<br/>Tipos e preços médios]
    end

    subgraph Backend["☁️ Firebase"]
        AUTH[Authentication<br/>E-mail/Senha]
        FS[(Firestore)]
        U1[usuarios/perfil]
        U2[usuarios/carro]
        U3[usuarios/abastecimentos]
        U4[usuarios/manutencoes]
    end

    subgraph Dispositivo["📱 Dispositivo"]
        GPS[GPS / Geolocalização]
        CAM[Câmera<br/>Leitura hodômetro]
        MAPS[Google Maps / Waze]
    end

    HTML --> APP
    APP --> CALC
    APP --> PWA
    APP --> CARROS
    APP --> COMB
    APP --> AUTH
    APP --> FS
    FS --> U1 & U2 & U3 & U4
    APP --> GPS
    APP --> CAM
    APP --> MAPS
```

---

## Estrutura de Pastas

```
login-app/
├── index.html              ← Página principal (todas as telas)
├── manifest.json           ← Config PWA (instalar no celular)
├── sw.js                   ← Service Worker (funciona offline)
├── css/
│   └── app.css             ← Estilos visuais
├── js/
│   ├── config.js           ← SUAS credenciais Firebase
│   ├── config.example.js   ← Exemplo de configuração
│   ├── app.js              ← Lógica principal e navegação
│   ├── calculos.js         ← Cálculos de consumo e gastos
│   ├── firebase.js         ← Salvar/ler dados no Firebase
│   ├── pwa.js              ← Banner "Instalar app"
│   └── data/
│       ├── carros.js       ← Base de carros e tanques
│       └── combustiveis.js ← Tipos de combustível e preços
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
└── DIAGRAMA.md             ← Este arquivo
```

---

## Telas e Funcionalidades

| Tela | Arquivo responsável | O que faz |
|------|---------------------|-----------|
| **1 - Login** | `app.js` → `handleLogin` | Nome, e-mail, senha, estado e cidade |
| **2 - Carro** | `app.js` + `carros.js` | Marca/modelo/ano + tanque automático |
| **3 - KM** | `app.js` → `handleSalvarKm` | Quilometragem inicial → Firebase |
| **4 - Histórico** | `app.js` → `renderizarHistorico` | Lista todos abastecimentos |
| **5 - Abastecer** | `app.js` + `calculos.js` | Valor, litros, km, consumo |
| **Home** | `app.js` → `atualizarHome` | Gastos dia/semana/mês |
| **Manutenção** | `app.js` | Óleo, pneus, filtros, etc. |
| **Perfil** | `app.js` | Dados do usuário |

---

## Banco de Dados Firebase (Firestore)

```
usuarios/
  └── {userId}/
        ├── nome, email, estado, cidade
        ├── dados/
        │     └── carro/
        │           ├── marca, modelo, ano
        │           ├── capacidadeTanque
        │           └── kmAtual
        ├── abastecimentos/
        │     └── {id}/
        │           ├── km, litros, valorTotal
        │           ├── tipoCombustivel
        │           ├── precoLitro, consumo
        │           └── criadoEm
        └── manutencoes/
              └── {id}/
                    ├── tipo, data, km, observacao
                    └── criadoEm
```

---

## Cálculos Automáticos

| Cálculo | Fórmula | Onde |
|---------|---------|------|
| Preço por litro | `valorTotal / litros` | `calculos.js` |
| km/L | `(kmAtual - kmAnterior) / litros` | `calculos.js` |
| Gasto por período | Soma de abastecimentos filtrados | `calculos.js` |
| Preço caro/barato | Compara com média regional | `combustiveis.js` + `calculos.js` |

---

## Combustíveis Suportados

- Gasolina Comum
- Gasolina Aditivada
- Gasolina Premium / Pódium
- Etanol
- Diesel S500
- Diesel S10
- GNV
- Arla 32

---

## PWA — Instalação no Celular

1. Abra o app no Chrome (Android) ou Safari (iOS)
2. Aparece banner **"Instale o FuelGestor"**
3. Android: clique **Instalar**
4. iOS: Safari → Compartilhar → **Adicionar à Tela de Início**

---

## GPS e Postos Próximos

- Botão **Minha localização** → usa GPS do aparelho
- **Postos no Maps** → abre Google Maps com postos próximos
- **Postos no Waze** → abre Waze com busca por postos

---

## IA — Leitura do Hodômetro

- Botão **Ler hodômetro (IA)** → abre câmera
- Captura foto do painel
- **Atualmente simula** a leitura (para produção, integre Tesseract.js ou Google Vision API)
- KM detectada pode ser usada no abastecimento

---

## Banners Publicitários (Futuro)

Espaços reservados na Home para postos anunciarem:

- `.banner-slot` — banner principal
- `.banner-slot-alt` — banner secundário

Para ativar anúncios reais, substitua o conteúdo dessas divs por imagens/links dos postos parceiros.

---

## Como Configurar o Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um projeto
3. Ative **Authentication** → E-mail/Senha
4. Crie **Firestore Database**
5. Copie as credenciais para `js/config.js`
6. Regras Firestore sugeridas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## Modo Demo (sem Firebase)

Se `config.js` ainda tiver `SUA_API_KEY`, o app funciona em **modo local** usando `localStorage`. Ideal para testar antes de configurar o Firebase.

---

## Como Rodar

```bash
# Opção 1: Abrir direto no navegador
# Abra index.html (alguns recursos PWA precisam de servidor)

# Opção 2: Servidor local (recomendado)
npx serve .
# ou
python -m http.server 8080
```

Acesse: `http://localhost:8080`

---

## Próximos Passos (Melhorias Futuras)

1. Integrar OCR real (Tesseract.js) para leitura do hodômetro
2. API ANP para preços médios atualizados automaticamente
3. Notificações push para lembrete de manutenção
4. Sistema de banners com painel admin para postos
5. Exportar histórico em PDF/Excel
6. Múltiplos veículos por usuário
