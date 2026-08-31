const messageForm = document.getElementById("messageForm");


messageForm.addEventListener("submit", function (event) {

  // Mencegah halaman reload
  event.preventDefault();


  // Mengambil data form
  const name =
    document.getElementById("name").value.trim();

  const email =
    document.getElementById("email").value.trim();

  const message =
    document.getElementById("message").value.trim();


  // Validasi
  if (!name || !email || !message) {

    alert("Silakan lengkapi semua data.");

    return;
  }


  // Untuk sementara
  alert(
    "Terima kasih, " +
    name +
    "!\n\n" +
    "Pesan kamu sudah diterima."
  );


  // Bersihkan form
  messageForm.reset();

});