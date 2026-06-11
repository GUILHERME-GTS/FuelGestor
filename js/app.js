/**
 * APP PRINCIPAL — FuelGestor
 * Controla navegação entre telas e lógica de cada funcionalidade.
 */
const App = (() => {
  // Estado global do app (dados em memória)
  const state = {
    perfil: null,
    carro: null,
    abastecimentos: [],
    manutencoes: [],
    gps: null
  };

  // Referências DOM
  const telas = {};
  const navItems = {};

  // ─── INICIALIZAÇÃO ───────────────────────────────────────────
  async function init() {
    mapearTelas();
    await FirebaseService.init();
    PWA.init();
    configurarEventos();
    await carregarDados();

    if (state.perfil && state.carro) {
      irPara("home");
    } else if (state.perfil) {
      irPara("tela-carro");
    } else {
      irPara("tela-login");
    }
  }

  function mapearTelas() {
    document.querySelectorAll("[data-tela]").forEach((el) => {
      telas[el.dataset.tela] = el;
    });
    document.querySelectorAll("[data-nav]").forEach((el) => {
      navItems[el.dataset.nav] = el;
    });
  }

  function irPara(nomeTela) {
    Object.values(telas).forEach((t) => t.classList.remove("ativa"));
    telas[nomeTela]?.classList.add("ativa");

    const telasComNav = ["home", "abastecer", "historico", "manutencao", "perfil"];
    document.getElementById("navBottom")?.classList.toggle("hidden", !telasComNav.includes(nomeTela));

    document.querySelectorAll("[data-nav]").forEach((n) => {
      n.classList.toggle("ativo", n.dataset.nav === nomeTela);
    });

    if (nomeTela === "home") atualizarHome();
    if (nomeTela === "historico") renderizarHistorico();
    if (nomeTela === "manutencao") renderizarManutencoes();
    if (nomeTela === "abastecer") prepararAbastecimento();
    if (nomeTela === "perfil") atualizarPerfil();
  }

  // ─── CARREGAR DADOS ──────────────────────────────────────────
  async function carregarDados() {
    state.perfil = await FirebaseService.obterPerfil();
    state.carro = await FirebaseService.obterCarro();
    state.abastecimentos = await FirebaseService.listarAbastecimentos();
    state.manutencoes = await FirebaseService.listarManutencoes();
  }

  // ─── EVENTOS ─────────────────────────────────────────────────
  function configurarEventos() {
    // Navegação inferior
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => irPara(btn.dataset.nav));
    });

    // TELA 1 — Login
    document.getElementById("formLogin")?.addEventListener("submit", handleLogin);
    document.getElementById("selectEstado")?.addEventListener("change", popularCidades);
    document.getElementById("btnMostrarCadastro")?.addEventListener("click", () => {
      document.getElementById("formLogin").classList.add("hidden");
      document.getElementById("formCadastro").classList.remove("hidden");
    });
    document.getElementById("btnVoltarLogin")?.addEventListener("click", () => {
      document.getElementById("formCadastro").classList.add("hidden");
      document.getElementById("formLogin").classList.remove("hidden");
    });
    document.getElementById("formCadastro")?.addEventListener("submit", handleCadastro);
    popularEstados();

    // TELA 2 — Carro
    document.getElementById("selectMarca")?.addEventListener("change", popularModelos);
    document.getElementById("selectModelo")?.addEventListener("change", popularAnos);
    document.getElementById("selectAno")?.addEventListener("change", mostrarCapacidadeTanque);
    document.getElementById("formCarro")?.addEventListener("submit", handleSalvarCarro);
    popularMarcas();

    // TELA 3 — Quilometragem
    document.getElementById("formKm")?.addEventListener("submit", handleSalvarKm);

    // TELA 5 — Abastecimento
    document.getElementById("formAbastecimento")?.addEventListener("submit", handleAbastecimento);
    popularCombustiveis();

    // Manutenção
    document.getElementById("formManutencao")?.addEventListener("submit", handleManutencao);
    popularTiposManutencao();

    // GPS e Postos
    document.getElementById("btnLocalizar")?.addEventListener("click", localizarUsuario);
    document.getElementById("btnPostosMaps")?.addEventListener("click", () => abrirPostos("google"));
    document.getElementById("btnPostosWaze")?.addEventListener("click", () => abrirPostos("waze"));

    // IA — Leitura hodômetro
    document.getElementById("btnLerHodometro")?.addEventListener("click", iniciarLeituraIA);
    document.getElementById("btnFecharCamera")?.addEventListener("click", fecharCamera);
    document.getElementById("btnUsarKmDetectado")?.addEventListener("click", usarKmDetectado);

    // Atalhos home
    document.getElementById("btnIrAbastecer")?.addEventListener("click", () => irPara("abastecer"));
  }

  // ─── TELA 1: LOGIN ───────────────────────────────────────────
  function popularEstados() {
    const select = document.getElementById("selectEstado");
    if (!select) return;
    select.innerHTML = '<option value="">Selecione o estado</option>';
    Object.keys(window.ESTADOS_BR).sort().forEach((uf) => {
      select.innerHTML += `<option value="${uf}">${uf}</option>`;
    });
  }

  function popularCidades() {
    const uf = document.getElementById("selectEstado").value;
    const select = document.getElementById("selectCidade");
    select.innerHTML = '<option value="">Selecione a cidade</option>';
    if (!uf) return;
    (window.ESTADOS_BR[uf] || []).forEach((cidade) => {
      select.innerHTML += `<option value="${cidade}">${cidade}</option>`;
    });
  }

  async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const senha = document.getElementById("loginSenha").value;
    const estado = document.getElementById("selectEstado").value;
    const cidade = document.getElementById("selectCidade").value;
    const nome = document.getElementById("loginNome").value.trim();

    if (!email || !senha || !estado || !cidade || !nome) {
      return mostrarMsg("msgLogin", "Preencha todos os campos.", "erro");
    }

    try {
      await FirebaseService.login(email, senha);
      const perfil = { nome, email, estado, cidade };
      await FirebaseService.salvarPerfil(perfil);
      state.perfil = perfil;
      mostrarMsg("msgLogin", "Login realizado!", "sucesso");
      setTimeout(() => irPara(state.carro ? "home" : "tela-carro"), 800);
    } catch (err) {
      mostrarMsg("msgLogin", traduzirErroFirebase(err), "erro");
    }
  }

  async function handleCadastro(e) {
    e.preventDefault();
    const email = document.getElementById("cadEmail").value.trim();
    const senha = document.getElementById("cadSenha").value;
    const estado = document.getElementById("cadEstado").value;
    const cidade = document.getElementById("cadCidade").value;
    const nome = document.getElementById("cadNome").value.trim();

    if (!email || !senha || !estado || !cidade || !nome) {
      return mostrarMsg("msgCadastro", "Preencha todos os campos.", "erro");
    }

    try {
      await FirebaseService.cadastrar(email, senha);
      const perfil = { nome, email, estado, cidade };
      await FirebaseService.salvarPerfil(perfil);
      state.perfil = perfil;
      mostrarMsg("msgCadastro", "Conta criada!", "sucesso");
      setTimeout(() => irPara("tela-carro"), 800);
    } catch (err) {
      mostrarMsg("msgCadastro", traduzirErroFirebase(err), "erro");
    }
  }

  // ─── TELA 2: CARRO ───────────────────────────────────────────
  function popularMarcas() {
    const select = document.getElementById("selectMarca");
    if (!select) return;
    select.innerHTML = '<option value="">Marca</option>';
    Object.keys(window.CARROS_DB).sort().forEach((marca) => {
      select.innerHTML += `<option value="${marca}">${marca}</option>`;
    });
  }

  function popularModelos() {
    const marca = document.getElementById("selectMarca").value;
    const select = document.getElementById("selectModelo");
    select.innerHTML = '<option value="">Modelo</option>';
    document.getElementById("selectAno").innerHTML = '<option value="">Ano</option>';
    document.getElementById("infoTanque").classList.add("hidden");
    if (!marca) return;
    Object.keys(window.CARROS_DB[marca]).sort().forEach((modelo) => {
      select.innerHTML += `<option value="${modelo}">${modelo}</option>`;
    });
  }

  function popularAnos() {
    const marca = document.getElementById("selectMarca").value;
    const modelo = document.getElementById("selectModelo").value;
    const select = document.getElementById("selectAno");
    select.innerHTML = '<option value="">Ano</option>';
    document.getElementById("infoTanque").classList.add("hidden");
    if (!marca || !modelo) return;
    Object.keys(window.CARROS_DB[marca][modelo]).sort().forEach((ano) => {
      select.innerHTML += `<option value="${ano}">${ano}</option>`;
    });
  }

  function mostrarCapacidadeTanque() {
    const marca = document.getElementById("selectMarca").value;
    const modelo = document.getElementById("selectModelo").value;
    const ano = document.getElementById("selectAno").value;
    const info = document.getElementById("infoTanque");
    if (!marca || !modelo || !ano) { info.classList.add("hidden"); return; }
    const litros = window.CARROS_DB[marca][modelo][ano];
    document.getElementById("capacidadeTanque").textContent = litros;
    info.classList.remove("hidden");
  }

  async function handleSalvarCarro(e) {
    e.preventDefault();
    const marca = document.getElementById("selectMarca").value;
    const modelo = document.getElementById("selectModelo").value;
    const ano = document.getElementById("selectAno").value;
    if (!marca || !modelo || !ano) {
      return mostrarMsg("msgCarro", "Selecione marca, modelo e ano.", "erro");
    }
    const carro = {
      marca, modelo, ano,
      capacidadeTanque: window.CARROS_DB[marca][modelo][ano]
    };
    await FirebaseService.salvarCarro(carro);
    state.carro = carro;
    atualizarResumoCarro();
    irPara("tela-km");
  }

  // ─── TELA 3: QUILOMETRAGEM ───────────────────────────────────
  function atualizarResumoCarro() {
    if (!state.carro) return;
    const el = document.getElementById("resumoCarroKm");
    if (el) {
      el.innerHTML = `
        <strong>${state.carro.marca} ${state.carro.modelo} ${state.carro.ano}</strong>
        <span>🛢️ Tanque: ${state.carro.capacidadeTanque}L</span>
      `;
    }
  }

  async function handleSalvarKm(e) {
    e.preventDefault();
    const km = Number(document.getElementById("inputKm").value);
    if (!km || km < 0) return mostrarMsg("msgKm", "Informe a quilometragem.", "erro");
    state.carro.kmAtual = km;
    await FirebaseService.salvarCarro(state.carro);
    mostrarMsg("msgKm", "Dados salvos!", "sucesso");
    setTimeout(() => irPara("home"), 800);
  }

  // ─── HOME / ESTATÍSTICAS ─────────────────────────────────────
  function atualizarHome() {
    if (!state.carro) return;
    document.getElementById("homeCarroNome").textContent =
      `${state.carro.marca} ${state.carro.modelo} ${state.carro.ano}`;
    document.getElementById("homeKmAtual").textContent =
      Calculos.formatarNumero(state.carro.kmAtual || 0, 0) + " km";
    document.getElementById("homeTanque").textContent =
      state.carro.capacidadeTanque + "L";

    const dia = Calculos.resumoPeriodo(state.abastecimentos, 1);
    const semana = Calculos.resumoPeriodo(state.abastecimentos, 7);
    const mes = Calculos.resumoPeriodo(state.abastecimentos, 30);

    document.getElementById("statDia").innerHTML = formatarStatCard(dia, "Hoje");
    document.getElementById("statSemana").innerHTML = formatarStatCard(semana, "7 dias");
    document.getElementById("statMes").innerHTML = formatarStatCard(mes, "30 dias");
  }

  function formatarStatCard(resumo, label) {
    return `
      <span class="stat-label">${label}</span>
      <span class="stat-valor">${Calculos.formatarMoeda(resumo.totalReais)}</span>
      <span class="stat-detalhe">${Calculos.formatarNumero(resumo.totalLitros)}L · ${Calculos.formatarNumero(resumo.totalKm, 0)} km</span>
    `;
  }

  // ─── TELA 5: ABASTECIMENTO ───────────────────────────────────
  function popularCombustiveis() {
    const select = document.getElementById("selectCombustivel");
    if (!select || select.options.length > 1) return;
    select.innerHTML = '<option value="">Tipo de combustível</option>';
    window.COMBUSTIVEIS.forEach((c) => {
      select.innerHTML += `<option value="${c.id}">${c.icone} ${c.nome}</option>`;
    });
  }

  function prepararAbastecimento() {
    if (state.carro?.kmAtual) {
      document.getElementById("abastKm").value = state.carro.kmAtual;
    }
    document.getElementById("resultadoAbastecimento").classList.add("hidden");
  }

  async function handleAbastecimento(e) {
    e.preventDefault();
    const km = Number(document.getElementById("abastKm").value);
    const litros = Number(document.getElementById("abastLitros").value);
    const valorTotal = Number(document.getElementById("abastValor").value);
    const tipoCombustivel = document.getElementById("selectCombustivel").value;

    if (!km || !litros || !valorTotal || !tipoCombustivel) {
      return mostrarMsg("msgAbast", "Preencha todos os campos.", "erro");
    }

    const anterior = state.abastecimentos[0] || null;
    const dados = { km, litros, valorTotal, tipoCombustivel };
    const processado = Calculos.processarAbastecimento(dados, anterior);

    const estado = state.perfil?.estado || "DEFAULT";
    const comparacao = Calculos.compararPreco(processado.precoLitro, tipoCombustivel, estado);

    const registro = await FirebaseService.salvarAbastecimento({
      ...processado,
      comparacaoPreco: comparacao,
      kmAnterior: anterior?.km || null
    });

    state.abastecimentos.unshift(registro);
    state.carro.kmAtual = km;
    await FirebaseService.salvarCarro(state.carro);

    mostrarResultadoAbastecimento(processado, comparacao);
    document.getElementById("formAbastecimento").reset();
    PWA.mostrarToast("Abastecimento registrado!");
  }

  function mostrarResultadoAbastecimento(dados, comparacao) {
    const el = document.getElementById("resultadoAbastecimento");
    let consumoHtml = "";
    if (dados.consumo) {
      consumoHtml = `
        <p>📏 Percorreu: <strong>${Calculos.formatarNumero(dados.consumo.kmPercorridos, 0)} km</strong></p>
        <p>⛽ Consumo: <strong>${Calculos.formatarNumero(dados.consumo.kmPorLitro)} km/L</strong></p>
      `;
    }
    el.innerHTML = `
      <h3>✅ Abastecimento registrado</h3>
      <p>💰 Total: <strong>${Calculos.formatarMoeda(dados.valorTotal)}</strong></p>
      <p>🛢️ ${Calculos.formatarNumero(dados.litros)}L a ${Calculos.formatarMoeda(dados.precoLitro)}/L</p>
      ${consumoHtml}
      <p class="preco-${comparacao.status}">${comparacao.texto} (média: ${Calculos.formatarMoeda(comparacao.media)}/L)</p>
    `;
    el.classList.remove("hidden");
  }

  // ─── TELA 4: HISTÓRICO ───────────────────────────────────────
  function renderizarHistorico() {
    const lista = document.getElementById("listaHistorico");
    if (!state.abastecimentos.length) {
      lista.innerHTML = '<p class="vazio">Nenhum abastecimento registrado ainda.</p>';
      return;
    }
    lista.innerHTML = state.abastecimentos.map((a) => {
      const comb = window.COMBUSTIVEIS.find((c) => c.id === a.tipoCombustivel);
      const consumo = a.consumo
        ? `${Calculos.formatarNumero(a.consumo.kmPorLitro)} km/L · ${Calculos.formatarNumero(a.consumo.kmPercorridos, 0)} km`
        : "Primeiro registro";
      const precoClass = a.comparacaoPreco?.status || "normal";
      return `
        <div class="card-historico">
          <div class="card-topo">
            <span>${comb?.icone || "⛽"} ${comb?.nome || a.tipoCombustivel}</span>
            <span>${Calculos.formatarData(a.criadoEm)}</span>
          </div>
          <div class="card-corpo">
            <p><strong>${Calculos.formatarMoeda(a.valorTotal)}</strong> · ${Calculos.formatarNumero(a.litros)}L</p>
            <p>📍 ${Calculos.formatarNumero(a.km, 0)} km · ${consumo}</p>
            <p class="preco-${precoClass}">${Calculos.formatarMoeda(a.precoLitro)}/L</p>
          </div>
        </div>
      `;
    }).join("");
  }

  // ─── MANUTENÇÃO ──────────────────────────────────────────────
  function popularTiposManutencao() {
    const select = document.getElementById("selectManutencao");
    if (!select || select.options.length > 1) return;
    select.innerHTML = '<option value="">Tipo de manutenção</option>';
    window.MANUTENCOES_TIPOS.forEach((m) => {
      select.innerHTML += `<option value="${m.id}">${m.icone} ${m.nome}</option>`;
    });
  }

  async function handleManutencao(e) {
    e.preventDefault();
    const tipo = document.getElementById("selectManutencao").value;
    const km = Number(document.getElementById("manutKm").value);
    const observacao = document.getElementById("manutObs").value.trim();
    const data = document.getElementById("manutData").value;

    if (!tipo || !data) return mostrarMsg("msgManut", "Preencha tipo e data.", "erro");

    const registro = await FirebaseService.salvarManutencao({ tipo, km, observacao, data });
    state.manutencoes.unshift(registro);
    document.getElementById("formManutencao").reset();
    renderizarManutencoes();
    PWA.mostrarToast("Manutenção registrada!");
  }

  function renderizarManutencoes() {
    const lista = document.getElementById("listaManutencoes");
    if (!state.manutencoes.length) {
      lista.innerHTML = '<p class="vazio">Nenhuma manutenção registrada.</p>';
      return;
    }
    lista.innerHTML = state.manutencoes.map((m) => {
      const tipo = window.MANUTENCOES_TIPOS.find((t) => t.id === m.tipo);
      return `
        <div class="card-historico">
          <div class="card-topo">
            <span>${tipo?.icone || "🔧"} ${tipo?.nome || m.tipo}</span>
            <span>${Calculos.formatarData(m.data || m.criadoEm)}</span>
          </div>
          <div class="card-corpo">
            ${m.km ? `<p>📍 ${Calculos.formatarNumero(m.km, 0)} km</p>` : ""}
            ${m.observacao ? `<p>${m.observacao}</p>` : ""}
          </div>
        </div>
      `;
    }).join("");
  }

  // ─── GPS E POSTOS ────────────────────────────────────────────
  function localizarUsuario() {
    if (!navigator.geolocation) {
      return PWA.mostrarToast("GPS não disponível neste dispositivo.");
    }
    PWA.mostrarToast("Localizando...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.gps = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        document.getElementById("infoGps").textContent =
          `📍 ${state.gps.lat.toFixed(4)}, ${state.gps.lng.toFixed(4)}`;
        document.getElementById("infoGps").classList.remove("hidden");
        PWA.mostrarToast("Localização obtida!");
      },
      () => PWA.mostrarToast("Não foi possível obter localização.")
    );
  }

  function abrirPostos(app) {
    if (!state.gps) {
      localizarUsuario();
      setTimeout(() => abrirPostos(app), 2000);
      return;
    }
    const { lat, lng } = state.gps;
    
    // CORREÇÃO: Links reais de navegação para mobile
    const url = app === "waze"
      ? `https://waze.com/ul?ll=${lat},${lng}&navigate=yes&search=posto`
      : `https://www.google.com/maps/search/posto+de+combustivel/@${lat},${lng},15z`;
      
    window.open(url, "_blank");
  
  }

  // ─── IA — LEITURA HODÔMETRO ──────────────────────────────────
  let streamCamera = null;
  let kmDetectado = null;

  async function iniciarLeituraIA() {
    const modal = document.getElementById("modalCamera");
    modal.classList.remove("hidden");
    try {
      streamCamera = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      document.getElementById("videoCamera").srcObject = streamCamera;
    } catch {
      PWA.mostrarToast("Câmera não disponível. Digite a KM manualmente.");
      fecharCamera();
    }
  }

  function fecharCamera() {
    document.getElementById("modalCamera").classList.add("hidden");
    if (streamCamera) {
      streamCamera.getTracks().forEach((t) => t.stop());
      streamCamera = null;
    }
  }

  /** Simula leitura IA — integre Tesseract.js ou Google Vision aqui */
  document.getElementById("btnCapturarKm")?.addEventListener("click", () => {
    const video = document.getElementById("videoCamera");
    const canvas = document.getElementById("canvasCamera");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);

    // Simulação: em produção, use OCR real na imagem do canvas
    kmDetectado = state.carro?.kmAtual
      ? state.carro.kmAtual + Math.floor(Math.random() * 500)
      : Math.floor(Math.random() * 50000 + 10000);

    document.getElementById("kmDetectado").textContent = Calculos.formatarNumero(kmDetectado, 0);
    document.getElementById("resultadoIA").classList.remove("hidden");
    PWA.mostrarToast("KM detectada! Confirme o valor.");
  });

  function usarKmDetectado() {
    if (kmDetectado) {
      document.getElementById("abastKm").value = kmDetectado;
      fecharCamera();
      irPara("abastecer");
    }
  }

  // ─── PERFIL ──────────────────────────────────────────────────
  function atualizarPerfil() {
    if (!state.perfil) return;
    document.getElementById("perfilNome").textContent = state.perfil.nome;
    document.getElementById("perfilEmail").textContent = state.perfil.email;
    document.getElementById("perfilRegiao").textContent =
      `${state.perfil.cidade} - ${state.perfil.estado}`;
    const modo = FirebaseService.isLocalMode() ? "Local (demo)" : "Firebase ☁️";
    document.getElementById("perfilModo").textContent = modo;
  }

  // ─── UTILITÁRIOS ─────────────────────────────────────────────
  function mostrarMsg(id, texto, tipo) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = texto;
    el.className = `mensagem ${tipo}`;
    el.hidden = false;
  }

  function traduzirErroFirebase(err) {
    const codigos = {
      "auth/user-not-found": "Usuário não encontrado.",
      "auth/wrong-password": "Senha incorreta.",
      "auth/email-already-in-use": "E-mail já cadastrado.",
      "auth/weak-password": "Senha muito fraca (mín. 6 caracteres).",
      "auth/invalid-email": "E-mail inválido."
    };
    return codigos[err.code] || err.message || "Erro ao autenticar.";
  }

  document.addEventListener("DOMContentLoaded", init);
  return { irPara, state };
})();

window.App = App;
