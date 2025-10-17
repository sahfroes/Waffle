import { auth, storage } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-storage.js";

const msg = document.getElementById("msg");

// --- CADASTRO ---
const cadBtn = document.getElementById("cadBtn");
if (cadBtn) {
  cadBtn.addEventListener("click", async () => {
    const email = document.getElementById("cadEmail").value;
    const senha = document.getElementById("cadSenha").value;

    try {
      await createUserWithEmailAndPassword(auth, email, senha);
      msg.textContent = "✅ Usuário cadastrado com sucesso!";
      msg.style.color = "green";
      setTimeout(() => (window.location.href = "login.html"), 2000);
    } catch (error) {
      msg.textContent = "⚠️ " + (error.code === "auth/email-already-in-use" ? 
        "E-mail já cadastrado." : error.message);
      msg.style.color = "red";
    }
  });
}

// --- LOGIN ---
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value;
    const senha = document.getElementById("loginSenha").value;

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      msg.textContent = "✅ Login bem-sucedido!";
      msg.style.color = "green";
      setTimeout(() => (window.location.href = "perfil.html"), 1000);
    } catch (error) {
      msg.textContent = "❌ E-mail ou senha incorretos.";
      msg.style.color = "red";
    }
  });
}

// --- OBSERVADOR DE SESSÃO ---
onAuthStateChanged(auth, (user) => {
  const userEmail = document.getElementById("userEmail");
  if (user) {
    if (userEmail) userEmail.textContent = user.email;
  } else {
    if (window.location.pathname.includes("perfil.html")) {
      window.location.href = "login.html";
    }
  }
});

// --- LOGOUT ---
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });
}

// --- UPLOAD DE FOTO ---
const uploadBtn = document.getElementById("uploadBtn");
if (uploadBtn) {
  uploadBtn.addEventListener("click", async () => {
    const file = document.getElementById("fotoPerfil").files[0];
    if (!file) {
      msg.textContent = "Selecione uma imagem primeiro!";
      msg.style.color = "red";
      return;
    }

    const user = auth.currentUser;
    const storageRef = ref(storage, `usuarios/${user.uid}/perfil.jpg`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    document.getElementById("imagemPerfil").src = url;
    msg.textContent = "✅ Imagem enviada com sucesso!";
    msg.style.color = "green";
  });
}
