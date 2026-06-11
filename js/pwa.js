/**
 * PWA — instalação do app e registro do Service Worker.
 */
const PWA = (() => {
  let deferredPrompt = null;

  function init() {
    registrarServiceWorker();
    escutarInstalacao();
    mostrarBannerInstalacao();
  }

  function registrarServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("Service Worker não registrado:", err);
      });
    }
  }

  function escutarInstalacao() {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      document.getElementById("bannerInstalar")?.classList.remove("hidden");
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      document.getElementById("bannerInstalar")?.classList.add("hidden");
      mostrarToast("App instalado com sucesso!");
    });
  }

  function mostrarBannerInstalacao() {
    const btn = document.getElementById("btnInstalarApp");
    if (!btn) return;

    btn.addEventListener("click", async () => {
      if (!deferredPrompt) {
        mostrarToast("Use o menu do navegador: 'Adicionar à tela inicial'");
        return;
      }
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        document.getElementById("bannerInstalar")?.classList.add("hidden");
      }
      deferredPrompt = null;
    });
  }

  function mostrarToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
  }

  return { init, mostrarToast };
})();

window.PWA = PWA;
