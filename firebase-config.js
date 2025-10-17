// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-storage.js";

// 🔥 Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAIpdO774eA4aUNEPGgaBTOWoTsoZ-ztA8",
  authDomain: "central-de-contas.firebaseapp.com",
  projectId: "central-de-contas",
  storageBucket: "central-de-contas.appspot.com", // 🔧 corrigido aqui
  messagingSenderId: "574822246441",
  appId: "1:574822246441:web:d79c576f71807d275e1438",
  measurementId: "G-PMJQ1PJFCE"
};

// 🚀 Inicializa o app e exporta os módulos usados
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
