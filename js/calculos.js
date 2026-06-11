/**
 * Cálculos de consumo, gastos e comparação de preços.
 */
const Calculos = (() => {
  function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function formatarNumero(valor, casas = 1) {
    return Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  }

  function formatarData(iso) {
    return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  /** Compara preço pago com média regional */
  function compararPreco(precoPago, tipoCombustivel, estado) {
    const medias = window.PRECOS_MEDIOS[estado] || window.PRECOS_MEDIOS.DEFAULT;
    const media = medias[tipoCombustivel] || medias.gasolina_comum;
    const diff = ((precoPago - media) / media) * 100;

    if (diff <= -5) return { status: "barato", texto: "Preço abaixo da média!", diff, media };
    if (diff >= 5) return { status: "caro", texto: "Preço acima da média", diff, media };
    return { status: "normal", texto: "Preço na média da região", diff, media };
  }

  /** Calcula consumo entre dois abastecimentos (km/l) */
  function calcularConsumo(kmAtual, kmAnterior, litros) {
    const kmPercorridos = kmAtual - kmAnterior;
    if (kmPercorridos <= 0 || litros <= 0) return null;
    return {
      kmPercorridos,
      kmPorLitro: kmPercorridos / litros,
      litrosPor100km: (litros / kmPercorridos) * 100
    };
  }

  /** Filtra abastecimentos por período */
  function filtrarPorPeriodo(abastecimentos, dias) {
    const limite = new Date();
    limite.setDate(limite.getDate() - dias);
    return abastecimentos.filter((a) => new Date(a.criadoEm) >= limite);
  }

  /** Resumo de gastos em um período */
  function resumoPeriodo(abastecimentos, dias) {
    const filtrados = filtrarPorPeriodo(abastecimentos, dias);
    let totalReais = 0;
    let totalLitros = 0;
    let totalKm = 0;

    for (let i = 0; i < filtrados.length; i++) {
      totalReais += filtrados[i].valorTotal || 0;
      totalLitros += filtrados[i].litros || 0;
      if (filtrados[i].consumo && filtrados[i].consumo.kmPercorridos) {
        totalKm += filtrados[i].consumo.kmPercorridos;
      }
    }

    const mediaDiariaReais = dias > 0 ? totalReais / dias : 0;
    const mediaDiariaLitros = dias > 0 ? totalLitros / dias : 0;
    const mediaDiariaKm = dias > 0 ? totalKm / dias : 0;

    return {
      totalReais, totalLitros, totalKm, quantidade: filtrados.length,
      mediaDiariaReais, mediaDiariaLitros, mediaDiariaKm
    };
  }

  /** Calcula dados do abastecimento atual comparando com o anterior */
  function processarAbastecimento(novo, anterior) {
    const precoLitro = novo.valorTotal / novo.litros;
    let consumo = null;

    if (anterior && novo.km > anterior.km) {
      consumo = calcularConsumo(novo.km, anterior.km, novo.litros);
    }

    return {
      ...novo,
      precoLitro,
      consumo,
      valorTotal: novo.valorTotal
    };
  }

  return {
    formatarMoeda, formatarNumero, formatarData,
    compararPreco, calcularConsumo, filtrarPorPeriodo,
    resumoPeriodo, processarAbastecimento
  };
})();

window.Calculos = Calculos;
