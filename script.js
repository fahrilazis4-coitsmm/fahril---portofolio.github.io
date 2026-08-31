const sections = [
  ...document.querySelectorAll(".page-section")
];
const navButtons = [
  ...document.querySelectorAll(".nav-btn[data-target]")
];
const dots = [
  ...document.querySelectorAll(".dot")
];
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

/* =====================================================
   PAGE STATE
===================================================== */

let currentIndex = 0;
let isAnimating = false;

/* =====================================================
   CONTACT MODAL
===================================================== */

const modal =
  document.getElementById("contactModal");

const contactCards =
  document.querySelectorAll("[data-contact]");

const closeContactButtons =
  document.querySelectorAll("[data-close-contact]");

const modalTitle =
  document.getElementById("contactTitle");

const modalDescription =
  document.getElementById("modalDescription");

const modalSocialIcon =
  document.getElementById("modalSocialIcon");

const modalOpenBtn =
  document.getElementById("modalOpenBtn");

/* =====================================================
   CONTACT DATA
===================================================== */

const contactData = {

  whatsapp: {
    title: "WhatsApp",

    description:
      "Hubungi saya melalui WhatsApp.",

    icon:
      '<i class="fa-brands fa-whatsapp"></i>',

    color:
      "#25D366",

    url:
      "https://wa.me/6282229544704"
  },

  facebook: {
    title: "Facebook",

    description:
      "Temukan saya dan lihat aktivitas saya di Facebook.",

    icon:
      '<i class="fa-brands fa-facebook-f"></i>',

    color:
      "#1877F2",

    url:
      "https://www.facebook.com/USERNAME_KAMU/"
  },

  github: {
    title: "GitHub",

    description:
      "Lihat project dan karya coding saya di GitHub.",

    icon:
      '<i class="fa-brands fa-github"></i>',

    color:
      "#ffffff",

    url:
      "https://github.com/Fahril-creator"
  },

  discord: {
    title: "Discord",

    description:
      "Hubungi saya melalui Discord.",

    icon:
      '<i class="fa-brands fa-discord"></i>',

    color:
      "#5865F2",

    url:
      "https://discord.com/users/ID_DISCORD_KAMU"
  },

  instagram: {
    title: "Instagram",

    description:
      "Lihat karya dan aktivitas saya di Instagram.",

    icon:
      '<i class="fa-brands fa-instagram"></i>',

    color:
      "#E1306C",

    url:
      "https://www.instagram.com/thohreell/"
  },

  tiktok: {
    title: "TikTok",

    description:
      "Lihat video dan konten saya di TikTok.",

    icon:
      '<i class="fa-brands fa-tiktok"></i>',

    color:
      "#ffffff",

    url:
      "https://www.tiktok.com/@thohreel_"
  },

  youtube: {
    title: "YouTube",

    description:
      "Lihat video dan karya saya di YouTube.",

    icon:
      '<i class="fa-brands fa-youtube"></i>',

    color:
      "#FF0000",

    url:
      "https://www.youtube.com/@USERNAME_KAMU"
  },

  email: {
    title: "Email",

    description:
      "Kirim pesan langsung kepada saya melalui email.",

    icon:
      '<i class="fa-solid fa-envelope"></i>',

    color:
      "#EA4335",

    url:
      "mailto:fahrilaziz64@gmail.com"
  }

};

/* =====================================================
   LOAD SECTION DARI HASH URL
===================================================== */

function loadSectionFromHash() {

  const hash =
    window.location.hash;

  /*
    Jika URL tidak mempunyai hash,
    tampilkan Home.
  */

  if (!hash) {

    currentIndex = 0;

  } else {

    /*
      Contoh:

      index.html#project

      menjadi:

      project
    */

    const targetId =
      hash.substring(1);

    const targetIndex =
      sections.findIndex(
        (section) =>
          section.id === targetId
      );

    /*
      Jika hash ditemukan,
      gunakan section tersebut.
    */

    if (targetIndex !== -1) {

      currentIndex =
        targetIndex;

    } else {

      /*
        Jika hash tidak ditemukan,
        kembali ke Home.
      */

      currentIndex = 0;
    }
  }

  /*
    Aktifkan section yang sesuai.
  */

  sections.forEach(
    (section, index) => {

      section.classList.toggle(
        "active-section",
        index === currentIndex
      );

      section.style.transform = "";
    }
  );

  /*
    Update semua navigasi.
  */

  updateNavigation();
}

/* =====================================================
   UPDATE URL HASH
===================================================== */

function updateHash() {

  const currentSection =
    sections[currentIndex];

  if (!currentSection) {
    return;
  }

  const newHash =
    "#" + currentSection.id;

  /*
    Gunakan replaceState supaya
    URL berubah tanpa reload halaman.
  */

  history.replaceState(
    null,
    "",
    newHash
  );
}

/* =====================================================
   UPDATE PAGE
===================================================== */

function updatePage(
  index,
  direction = 1
) {

  /*
    Cegah perpindahan ketika animasi
    masih berjalan.
  */

  if (
    isAnimating ||
    index === currentIndex ||
    index < 0 ||
    index >= sections.length
  ) {
    return;
  }


  isAnimating = true;


  const previousIndex =
    currentIndex;

  currentIndex =
    index;


  /* ---------------------------------------------------
     UPDATE SEMUA SECTION
  --------------------------------------------------- */

  sections.forEach(
    (section, i) => {

      section.classList.toggle(
        "active-section",
        i === currentIndex
      );


      section.classList.remove(
        "slide-out-right"
      );


      section.style.transform =
        "";


      /*
        Section sebelumnya
      */

      if (i === previousIndex) {

        if (direction > 0) {

          section.style.transform =
            "translateX(-35px)";

        } else {

          section.style.transform =
            "translateX(35px)";
        }


        /*
          Jika Home keluar,
          gunakan animasi keluar.
        */

        if (
          section.id === "home" &&
          direction > 0
        ) {

          section.classList.add(
            "slide-out-right"
          );
        }
      }
    }
  );

  /* ---------------------------------------------------
     ANIMASI SECTION BARU
  --------------------------------------------------- */

  requestAnimationFrame(() => {

    const active =
      sections[currentIndex];

    if (!active) {
      return;
    }

    active.style.transform =
      "translateX(0)";

    /*
      Restart animation reveal
    */

    active
      .querySelectorAll(".reveal")
      .forEach((element) => {

        element.classList.remove(
          "reveal"
        );

        void element.offsetWidth;

        element.classList.add(
          "reveal"
        );
      });
  });

  /*
    Update URL.

    Contoh:

    Home      → #home
    About     → #about
    Project   → #project
    Contact   → #contact
  */

  updateHash();

  /*
    Update navigasi.
  */

  updateNavigation();

  /*
    Tunggu animasi selesai.
  */

  setTimeout(() => {

    isAnimating = false;

  }, 700);
}

/* =====================================================
   UPDATE NAVIGATION
===================================================== */

function updateNavigation() {

  const currentSection =
    sections[currentIndex];

  if (!currentSection) {
    return;
  }

  /* ---------------------------------------------------
     NAVBAR
  --------------------------------------------------- */

  navButtons.forEach(
    (button) => {

      const target =
        button.dataset.target;

      /*
        About Me mencakup:

        about
        personal
        goal
      */

      const active =
        target === currentSection.id ||

        (
          target === "about" &&
          [
            "about",
            "personal",
            "goal"
          ].includes(
            currentSection.id
          )
        );

      button.classList.toggle(
        "active",
        active
      );
    }
  );

  /* ---------------------------------------------------
     DOT NAVIGATION
  --------------------------------------------------- */

  const aboutPages = [
    1, // About
    2, // Personal
    3  // Goal
  ];

  dots.forEach(
    (dot, index) => {

      dot.classList.toggle(
        "active",
        aboutPages[index] === currentIndex
      );
    }
  );

  /* ---------------------------------------------------
     TAMPILKAN / SEMBUNYIKAN DOT
  --------------------------------------------------- */

  const dotsContainer =
    document.querySelector(".dots");

  if (dotsContainer) {

    if (
      [
        "about",
        "personal",
        "goal"
      ].includes(
        currentSection.id
      )
    ) {

      dotsContainer.classList.remove(
        "is-hidden"
      );

    } else {

      dotsContainer.classList.add(
        "is-hidden"
      );
    }
  }

  /* ---------------------------------------------------
     TOMBOL PREVIOUS
  ---------------------------------------------------

     Previous disembunyikan di:

     - Home
     - About Me
     - My Project
     - Contact
  */

  if (prevBtn) {

    prevBtn.classList.toggle(
      "is-hidden",

      currentIndex === 0 ||

      currentIndex === 1 ||

      currentSection.id === "project" ||

      currentSection.id === "contact"
    );
  }

  /* ---------------------------------------------------
     TOMBOL NEXT
  ---------------------------------------------------

     Next disembunyikan di:

     - Home
     - My Goal
     - My Project
     - Contact
  */

  if (nextBtn) {

    nextBtn.classList.toggle(
      "is-hidden",

      currentIndex === 0 ||

      currentSection.id === "goal" ||

      currentSection.id === "project" ||

      currentSection.id === "contact"
    );
  }
}

/* =====================================================
   NEXT PAGE
===================================================== */

function goNext() {

  if (
    currentIndex <
    sections.length - 1
  ) {

    updatePage(
      currentIndex + 1,
      1
    );
  }
}

/* =====================================================
   PREVIOUS PAGE
===================================================== */

function goPrevious() {

  if (currentIndex > 0) {

    updatePage(
      currentIndex - 1,
      -1
    );
  }
}

/* =====================================================
   NAVBAR BUTTON
===================================================== */

navButtons.forEach(
  (button) => {

    button.addEventListener(
      "click",
      () => {

        const targetId =
          button.dataset.target;

        const targetIndex =
          sections.findIndex(
            (section) =>
              section.id === targetId
          );

        if (targetIndex === -1) {
          return;
        }

        /*
          Tentukan arah animasi.
        */

        const direction =
          targetIndex > currentIndex
            ? 1
            : -1;

        updatePage(
          targetIndex,
          direction
        );
      }
    );
  }
);

/* =====================================================
   DOT BUTTON
===================================================== */

dots.forEach(
  (dot) => {

    dot.addEventListener(
      "click",
      () => {

        const targetIndex =
          Number(
            dot.dataset.index
          );

        if (
          Number.isNaN(
            targetIndex
          )
        ) {
          return;
        }

        const direction =
          targetIndex > currentIndex
            ? 1
            : -1;

        updatePage(
          targetIndex,
          direction
        );
      }
    );
  }
);

/* =====================================================
   PREVIOUS / NEXT BUTTON
===================================================== */

if (prevBtn) {

  prevBtn.addEventListener(
    "click",
    goPrevious
  );
}

if (nextBtn) {

  nextBtn.addEventListener(
    "click",
    goNext
  );
}

/* =====================================================
   CONTACT MODAL
   OPEN
===================================================== */

function openContactModal(
  contactId
) {

  const data =
    contactData[contactId];

  if (
    !data ||
    !modal
  ) {
    return;
  }

  /*
    Judul
  */

  if (modalTitle) {

    modalTitle.textContent =
      data.title;
  }

  /*
    Deskripsi
  */

  if (modalDescription) {

    modalDescription.textContent =
      data.description;
  }

  /*
    Icon
  */

  if (modalSocialIcon) {

    modalSocialIcon.innerHTML =
      data.icon;

    modalSocialIcon.style.setProperty(
      "--social-color",
      data.color
    );
  }

  /*
    Link tombol OPEN
  */

  if (modalOpenBtn) {

    modalOpenBtn.href =
      data.url;

    modalOpenBtn.target =
      "_blank";

    modalOpenBtn.rel =
      "noopener noreferrer";
  }

  /*
    Buka modal
  */

  modal.classList.add(
    "open"
  );

  modal.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.style.overflow =
    "hidden";
}

/* =====================================================
   CONTACT MODAL
   CLOSE
===================================================== */

function closeModal() {

  if (!modal) {
    return;
  }

  modal.classList.remove(
    "open"
  );

  modal.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.style.overflow =
    "";


  /*
    Pastikan tombol OPEN
    kembali tampil.
  */

  if (modalOpenBtn) {

    modalOpenBtn.style.display =
      "inline-flex";
  }
}

/* =====================================================
   CONTACT CARD CLICK
===================================================== */

contactCards.forEach(
  (card) => {

    card.addEventListener(
      "click",
      () => {

        const contactId =
          card.dataset.contact;


        openContactModal(
          contactId
        );
      }
    );
  }
);

/* =====================================================
   CONTACT CLOSE BUTTON
===================================================== */

closeContactButtons.forEach(
  (button) => {

    button.addEventListener(
      "click",
      closeModal
    );
  }
);

/* =====================================================
   KEYBOARD NAVIGATION
===================================================== */

document.addEventListener(
  "keydown",
  (event) => {

    /*
      Jika Contact Modal terbuka,
      jangan jalankan navigasi halaman.
    */

    if (
      modal &&
      modal.classList.contains("open")
    ) {

      if (
        event.key === "Escape"
      ) {

        closeModal();
      }

      return;
    }

    /*
      Panah kanan / bawah
      = Next
    */

    if (
      event.key === "ArrowRight" ||
      event.key === "ArrowDown"
    ) {

      goNext();
    }

    /*
      Panah kiri / atas
      = Previous
    */

    if (
      event.key === "ArrowLeft" ||
      event.key === "ArrowUp"
    ) {

      goPrevious();
    }
  }
);

/* =====================================================
   TOUCH / SWIPE
===================================================== */

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener(
  "touchstart",
  (event) => {

    touchStartX =
      event.changedTouches[0].screenX;

    touchStartY =
      event.changedTouches[0].screenY;

  },
  {
    passive: true
  }
);

document.addEventListener(
  "touchend",
  (event) => {

    /*
      Jangan swipe jika modal terbuka.
    */

    if (
      modal &&
      modal.classList.contains("open")
    ) {
      return;
    }

    const touchEndX =
      event.changedTouches[0].screenX;

    const touchEndY =
      event.changedTouches[0].screenY;

    const deltaX =
      touchEndX - touchStartX;

    const deltaY =
      touchEndY - touchStartY;

    /*
      Minimal swipe 60px.
    */

    if (
      Math.abs(deltaX) > 60 &&
      Math.abs(deltaX) >
      Math.abs(deltaY)
    ) {

      /*
        Swipe kiri
        = Next
      */

      if (deltaX < 0) {

        goNext();

      } else {

        /*
          Swipe kanan
          = Previous
        */

        goPrevious();
      }
    }

  },
  {
    passive: true
  }
);

/* =====================================================
   PROJECT MODAL
===================================================== */

const projectModal =
  document.getElementById(
    "projectModal"
  );

const projectButtons =
  document.querySelectorAll(
    ".project-btn"
  );

const closeProjectButtons =
  document.querySelectorAll(
    "[data-close-project]"
  );

const projectModalIcon =
  document.getElementById(
    "projectModalIcon"
  );

const projectModalTitle =
  document.getElementById(
    "projectModalTitle"
  );

const projectModalDescription =
  document.getElementById(
    "projectModalDescription"
  );

const projectModalCategory =
  document.getElementById(
    "projectModalCategory"
  );

const projectModalTools =
  document.getElementById(
    "projectModalTools"
  );

const projectModalLink =
  document.getElementById(
    "projectModalLink"
  );

/* =====================================================
   PROJECT DATA
===================================================== */

const projectData = {

  design: {

    title:
      "Design Project",

    description:
      "Project desain visual dan creative design untuk kebutuhan digital maupun branding.",

    category:
      "Graphic Design",

    tools:
      "Canva, Photoshop",

    icon:
      '<i class="fa-solid fa-palette"></i>',

    link:
      "project1.html"
  },

  brand: {

    title:
      "Brand Identity",

    description:
      "Konsep logo, visual identity, dan branding dengan tampilan modern.",

    category:
      "Branding",

    tools:
      "Canva, Illustrator",

    icon:
      '<i class="fa-solid fa-pen-nib"></i>',

    link:
      "project2.html"
  },

  website: {

    title:
      "Front-end Development",

    description:
      "Website portfolio dengan HTML, CSS, dan JavaScript murni.",

    category:
      "Front-End Development",

    tools:
      "HTML, CSS, JavaScript, AI, Canva",

    icon:
      '<i class="fa-solid fa-code"></i>',

    link:
      "project3.html"
  },

  uiux: {

    title:
      "UI Design",

    description:
      "Konsep interface yang clean, modern, dan mudah digunakan.",

    category:
      "UI/UX Design",

    tools:
      "Figma, Canva",

    icon:
      '<i class="fa-solid fa-mobile-screen-button"></i>',

    link:
      "project4.html"
  }

};

/* =====================================================
   PROJECT POPUP
   OPEN
===================================================== */

projectButtons.forEach(
  (button) => {

    button.addEventListener(
      "click",
      (event) => {

        /*
          Jangan mengikuti link asli
          dari tombol project.
        */

        event.preventDefault();

        const projectId =
          button.dataset.project;

        const data =
          projectData[projectId];

        if (
          !data ||
          !projectModal
        ) {
          return;
        }

        /*
          Judul
        */

        if (projectModalTitle) {

          projectModalTitle.textContent =
            data.title;
        }

        /*
          Deskripsi
        */

        if (projectModalDescription) {

          projectModalDescription.textContent =
            data.description;
        }

        /*
          Category
        */

        if (projectModalCategory) {

          projectModalCategory.textContent =
            data.category;
        }

        /*
          Tools
        */

        if (projectModalTools) {

          projectModalTools.textContent =
            data.tools;
        }

        /*
          Icon
        */

        if (projectModalIcon) {

          projectModalIcon.innerHTML =
            data.icon;
        }

        /*
          Link halaman project
        */

        if (projectModalLink) {

          projectModalLink.href =
            data.link;
        }

        /*
          Buka popup
        */

        projectModal.classList.add(
          "open"
        );

        projectModal.setAttribute(
          "aria-hidden",
          "false"
        );

        document.body.style.overflow =
          "hidden";
      }
    );
  }
);

/* =====================================================
   PROJECT MODAL
   CLOSE
===================================================== */
function closeProjectModal() {

  if (!projectModal) {
    return;
  }

  projectModal.classList.remove(
    "open"
  );

  projectModal.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.style.overflow =
    "";
}

/* =====================================================
   PROJECT CLOSE BUTTON
===================================================== */

closeProjectButtons.forEach(
  (button) => {

    button.addEventListener(
      "click",
      closeProjectModal
    );
  }
);

/* =====================================================
   PROJECT MODAL ESC
===================================================== */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      projectModal &&
      projectModal.classList.contains(
        "open"
      )
    ) {

      closeProjectModal();
    }
  }
);


/* =====================================================
   INITIALIZE
===================================================== */
loadSectionFromHash();
if (!window.location.hash) {

  history.replaceState(
    null,
    "",
    "#home"
  );
}

/*
  Update navigasi terakhir.
*/

updateNavigation();

/* =====================================================
   HASH CHANGE
===================================================== */
window.addEventListener(
  "hashchange",
  () => {

    loadSectionFromHash();
  }
);