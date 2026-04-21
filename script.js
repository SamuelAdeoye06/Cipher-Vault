function validatePassword(password) {
  if (password.length < 6) {
    showModal("Password must be at least 6 characters");
    return false;
  }
  return true;
}

function togglePassword() {
  const input = document.getElementById("passwordInput");
  const icon = document.getElementById("eyeIcon");

  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("bi-eye");
    icon.classList.add("bi-eye-slash");
  } else {
    input.type = "password";
    icon.classList.remove("bi-eye-slash");
    icon.classList.add("bi-eye");
  }
}

function encryptText() {
  const text = document.getElementById("textInput");
  const password = document.getElementById("passwordInput");

  if (!text.value || !password.value) {
    return showModal("Fill all fields");
  }

  if (!validatePassword(password.value)) return;

  const encrypted = CryptoJS.AES.encrypt(text.value, password.value).toString();

  const hash = CryptoJS.SHA256(encrypted).toString();

  const finalOutput = encrypted + "::" + hash;

  document.getElementById("resultText").innerText = finalOutput;

  // text.value = "";
  password.value = "";

  showModal("Encrypted");
}

function decryptText() {
  const text = document.getElementById("textInput");
  const password = document.getElementById("passwordInput");

  if (!text.value || !password.value) {
    return showModal("Fill all fields");
  }

  if (!validatePassword(password.value)) return;

  try {
    const parts = text.value.split("::");

    if (parts.length !== 2) {
      return showModal("Invalid encrypted text");
    }

    const encrypted = parts[0];
    const originalHash = parts[1];


    const newHash = CryptoJS.SHA256(encrypted).toString();

    if (newHash !== originalHash) {
      return showModal("Encrypted message not correct");
    }

    const bytes = CryptoJS.AES.decrypt(encrypted, password.value);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    if (!decrypted) {
      return showModal("Wrong password");
    }

    document.getElementById("resultText").innerText = decrypted;

    // text.value = "";
    password.value = "";

    showModal("Decrypted");

  } catch {
    showModal("Invalid encrypted text");
  }
}

function copyResult() {
  const text = document.getElementById("resultText").innerText;
  const copyBtn = document.getElementById("copyChange");

  if (!text || text === "No result yet...") {
    return showModal("Nothing to copy");
  }

  navigator.clipboard.writeText(text);
  copyBtn.innerHTML = `<i class="bi bi-check-lg"></i>`;

  setTimeout(() => {
    copyBtn.innerHTML = `<i class="bi bi-clipboard"></i>`;
  }, 2500);
}

function clearOutput() {
  document.getElementById("resultText").innerText = "No result yet...";
}

// MODAL
function showModal(message) {
  document.getElementById("modalText").innerText = message;
  const modal = new bootstrap.Modal(document.getElementById("resultModal"));
  modal.show();
}