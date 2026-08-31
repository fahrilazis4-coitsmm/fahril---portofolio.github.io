const projectSlides =
    document.querySelectorAll(".project-slide");

let currentSlide = 0;

function changeSlide() {

    // Fade out gambar sekarang
    projectSlides[currentSlide]
        .classList.remove("active");

    // Pindah ke gambar berikutnya
    currentSlide++;

    // Jika sudah sampai L,
    // kembali lagi ke F
    if (currentSlide >= projectSlides.length) {
        currentSlide = 0;
    }

    // Fade in gambar berikutnya
    projectSlides[currentSlide]
        .classList.add("active");
}


// Ganti gambar setiap 3 detik
setInterval(changeSlide, 3000);

