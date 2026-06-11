/**
 * Serviço Firebase — salva e lê dados do usuário, carro, abastecimentos e manutenções.
 * Se Firebase não estiver configurado, usa localStorage como fallback.
 */
const FirebaseService = (() => {
  let db = null;
  let auth = null;
  let userId = null;
  let useLocal = true;

  function isConfigured() {
    const cfg = window.FIREBASE_CONFIG;
    return cfg && cfg.apiKey && cfg.apiKey !== "SUA_API_KEY";
  }

  async function init() {
    if (!isConfigured()) {
      console.warn("Firebase não configurado — usando armazenamento local.");
      userId = localStorage.getItem("fuelapp_userId") || "local_" + Date.now();
      localStorage.setItem("fuelapp_userId", userId);
      return false;
    }

    try {
      const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js");
      const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } =
        await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js");
      const { getFirestore, doc, setDoc, getDoc, collection, addDoc, getDocs, query, orderBy, deleteDoc } =
        await import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js");

      const app = initializeApp(window.FIREBASE_CONFIG);
      auth = getAuth(app);
      db = getFirestore(app);
      useLocal = false;

      window._firebaseHelpers = { doc, setDoc, getDoc, collection, addDoc, getDocs, query, orderBy, deleteDoc,
        createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged };

      return new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
          userId = user ? user.uid : null;
          resolve(!!user);
        });
      });
    } catch (err) {
      console.error("Erro ao iniciar Firebase:", err);
      useLocal = true;
      userId = localStorage.getItem("fuelapp_userId") || "local_" + Date.now();
      localStorage.setItem("fuelapp_userId", userId);
      return false;
    }
  }

  async function login(email, senha) {
    if (useLocal) {
      userId = "local_" + btoa(email).replace(/[^a-z0-9]/gi, "").slice(0, 20);
      localStorage.setItem("fuelapp_userId", userId);
      localStorage.setItem("fuelapp_email", email);
      return { uid: userId, email };
    }
    const { signInWithEmailAndPassword } = window._firebaseHelpers;
    const cred = await signInWithEmailAndPassword(auth, email, senha);
    userId = cred.user.uid;
    return cred.user;
  }

  async function cadastrar(email, senha) {
    if (useLocal) return login(email, senha);
    const { createUserWithEmailAndPassword } = window._firebaseHelpers;
    const cred = await createUserWithEmailAndPassword(auth, email, senha);
    userId = cred.user.uid;
    return cred.user;
  }

  function localKey(tipo) {
    return `fuelapp_${userId}_${tipo}`;
  }

  async function salvarPerfil(dados) {
    if (useLocal) {
      localStorage.setItem(localKey("perfil"), JSON.stringify(dados));
      return;
    }
    const { doc, setDoc } = window._firebaseHelpers;
    await setDoc(doc(db, "usuarios", userId), { ...dados, atualizadoEm: new Date().toISOString() }, { merge: true });
  }

  async function obterPerfil() {
    if (useLocal) {
      const raw = localStorage.getItem(localKey("perfil"));
      return raw ? JSON.parse(raw) : null;
    }
    const { doc, getDoc } = window._firebaseHelpers;
    const snap = await getDoc(doc(db, "usuarios", userId));
    return snap.exists() ? snap.data() : null;
  }

  async function salvarCarro(dados) {
    if (useLocal) {
      localStorage.setItem(localKey("carro"), JSON.stringify(dados));
      return;
    }
    const { doc, setDoc } = window._firebaseHelpers;
    await setDoc(doc(db, "usuarios", userId, "dados", "carro"), { ...dados, atualizadoEm: new Date().toISOString() });
  }

  async function obterCarro() {
    if (useLocal) {
      const raw = localStorage.getItem(localKey("carro"));
      return raw ? JSON.parse(raw) : null;
    }
    const { doc, getDoc } = window._firebaseHelpers;
    const snap = await getDoc(doc(db, "usuarios", userId, "dados", "carro"));
    return snap.exists() ? snap.data() : null;
  }

  async function salvarAbastecimento(dados) {
    const registro = { ...dados, criadoEm: new Date().toISOString() };
    if (useLocal) {
      const lista = JSON.parse(localStorage.getItem(localKey("abastecimentos")) || "[]");
      registro.id = "local_" + Date.now();
      lista.unshift(registro);
      localStorage.setItem(localKey("abastecimentos"), JSON.stringify(lista));
      return registro;
    }
    const { collection, addDoc } = window._firebaseHelpers;
    const ref = await addDoc(collection(db, "usuarios", userId, "abastecimentos"), registro);
    return { id: ref.id, ...registro };
  }

  async function listarAbastecimentos() {
    if (useLocal) {
      return JSON.parse(localStorage.getItem(localKey("abastecimentos")) || "[]");
    }
    const { collection, getDocs, query, orderBy } = window._firebaseHelpers;
    const q = query(collection(db, "usuarios", userId, "abastecimentos"), orderBy("criadoEm", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async function salvarManutencao(dados) {
    const registro = { ...dados, criadoEm: new Date().toISOString() };
    if (useLocal) {
      const lista = JSON.parse(localStorage.getItem(localKey("manutencoes")) || "[]");
      registro.id = "local_" + Date.now();
      lista.unshift(registro);
      localStorage.setItem(localKey("manutencoes"), JSON.stringify(lista));
      return registro;
    }
    const { collection, addDoc } = window._firebaseHelpers;
    const ref = await addDoc(collection(db, "usuarios", userId, "manutencoes"), registro);
    return { id: ref.id, ...registro };
  }

  async function listarManutencoes() {
    if (useLocal) {
      return JSON.parse(localStorage.getItem(localKey("manutencoes")) || "[]");
    }
    const { collection, getDocs, query, orderBy } = window._firebaseHelpers;
    const q = query(collection(db, "usuarios", userId, "manutencoes"), orderBy("criadoEm", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  function getUserId() { return userId; }
  function isLocalMode() { return useLocal; }

  return {
    init, login, cadastrar, salvarPerfil, obterPerfil, salvarCarro, obterCarro,
    salvarAbastecimento, listarAbastecimentos, salvarManutencao, listarManutencoes,
    getUserId, isLocalMode, isConfigured
  };
})();

window.FirebaseService = FirebaseService;
