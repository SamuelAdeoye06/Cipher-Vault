function validatePassword(password) {
  if (password.length < 6) {
    showModal("Password must be at least 6 characters");
    return false;
  }
  return true;
}

function encryptText() {
  const text = document.getElementById("textInput");
  const password = document.getElementById("passwordInput");

  if (!text.value || !password.value) {
    return showModal("Fill all fields");
  }

  if (!validatePassword(password.value)) return;

  const encrypted = CryptoJS.AES.encrypt(text.value, password.value).toString();

  document.getElementById("resultText").innerText = encrypted;

  text.value = "";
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
    const bytes = CryptoJS.AES.decrypt(text.value, password.value);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    if (!decrypted) {
      return showModal("Wrong password");
    }

    document.getElementById("resultText").innerText = decrypted;

    text.value = "";
    password.value = "";

    showModal("Decrypted");

  } catch {
    showModal("Invalid encrypted text");
  }
}

function copyResult() {
  const text = document.getElementById("resultText").innerText;

  if (!text || text === "No result yet...") {
    return showModal("Nothing to copy");
  }

  navigator.clipboard.writeText(text);
  showModal("Copied");
}

function clearOutput() {
  document.getElementById("resultText").innerText = "No result yet...";
  showModal("Cleared");
}

// MODAL
function showModal(message) {
  document.getElementById("modalText").innerText = message;
  const modal = new bootstrap.Modal(document.getElementById("resultModal"));
  modal.show();
}