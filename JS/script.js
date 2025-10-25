// Fungsi validasi form pesan
function validateForm() {
  const name = document.getElementById('name-input').value.trim();
  const email = document.getElementById('email-input').value.trim();
  const message = document.getElementById('message-input').value.trim();

  if (!name || !email || !message) {
    alert('⚠️ Harap isi semua kolom sebelum mengirim.');
    return;
  }

  alert(`Terima kasih, ${name}! Pesan kamu sudah terkirim.`);
  document.getElementById('message-form').reset();
}

// Animasi muncul perlahan saat scroll (opsional)
window.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
});

function showResult() {
  const name = document.getElementById("name-input").value;
  const email = document.getElementById("email-input").value;
  const birthdate = document.getElementById("birthdate-input").value;
  const gender = document.querySelector('input[name="gender"]:checked')?.value;
  const message = document.getElementById("message-input").value;

  if (!name || !email || !birthdate || !gender || !message) {
    alert("⚠️ Harap isi semua kolom sebelum mengirim!");
    return;
  }

  document.getElementById("current-time").innerText = new Date().toString();
  document.getElementById("result-name").innerText = name;
  document.getElementById("result-email").innerText = email;
  document.getElementById("result-birthdate").innerText = birthdate;
  document.getElementById("result-gender").innerText = gender;
  document.getElementById("result-message").innerText = message;

  alert(`Terima kasih, ${name}! Data kamu sudah tampil di sebelah kanan.`);
  document.getElementById("message-form").reset();
}
