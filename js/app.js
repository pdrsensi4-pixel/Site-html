// ===== Tela de Key =====
var VALID_KEY = "000-0000-0000";
var keyScreen = document.getElementById("key-screen");
var dashScreen = document.getElementById("dash-screen");
var keyInput = document.getElementById("key-input");
var keySubmit = document.getElementById("key-submit");
var keyError = document.getElementById("key-error");

// Máscara automática: 000-0000-0000
keyInput.addEventListener("input", function (e) {
  var raw = e.target.value.replace(/\D/g, "").slice(0, 11);
  var formatted = raw;
  if (raw.length > 3) formatted = raw.slice(0, 3) + "-" + raw.slice(3);
  if (raw.length > 7) formatted = raw.slice(0, 3) + "-" + raw.slice(3, 7) + "-" + raw.slice(7);
  e.target.value = formatted;
});

keySubmit.addEventListener("click", function () {
  var val = keyInput.value.trim();
  if (val === VALID_KEY) {
    keyError.textContent = "";
    keyScreen.classList.remove("active");
    dashScreen.classList.add("active");
  } else {
    keyError.textContent = "Chave inválida. Tente novamente.";
  }
});

keyInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") keySubmit.click();
});

// ===== Snackbar =====
var snackbar = document.getElementById("snackbar");
var snackbarText = document.getElementById("snackbar-text");
var snackbarTimer;

function showSnackbar(msg) {
  snackbarText.textContent = msg;
  snackbar.classList.add("show");
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(function () {
    snackbar.classList.remove("show");
  }, 4000);
}

// ===== Botões do Dashboard =====
document.getElementById("ativar-btn").addEventListener("click", function () {
  showSnackbar("Painel ativado com sucesso.");
  this.textContent = this.textContent === "ATIVAR" ? "DESATIVAR" : "ATIVAR";
});

document.getElementById("abrir-jogo-btn").addEventListener("click", function () {
  showSnackbar("Esta função requer o app nativo (Android).");
});

document.getElementById("shizuku-btn").addEventListener("click", function () {
  var status = document.getElementById("shizuku-status");
  var btn = this;
  if (btn.textContent === "ATIVAR") {
    status.textContent = "Conexão Shizuku disponível apenas no app nativo.";
    btn.textContent = "DESATIVAR";
    showSnackbar("Shizuku requer app nativo (Android).");
  } else {
    status.textContent = "BIBLIOTECAS SHIZUKU AUSENTES. Adicione os JARs em app/libs e recompile.";
    btn.textContent = "ATIVAR";
  }
});

// ===== Settings Modal =====
var modal = document.getElementById("settings-modal");
document.getElementById("settings-btn").addEventListener("click", function () {
  modal.classList.add("active");
});
document.getElementById("modal-close").addEventListener("click", function () {
  modal.classList.remove("active");
});
modal.addEventListener("click", function (e) {
  if (e.target === modal) modal.classList.remove("active");
});

document.getElementById("logout-btn").addEventListener("click", function () {
  modal.classList.remove("active");
  dashScreen.classList.remove("active");
  keyScreen.classList.add("active");
  keyInput.value = "";
});
