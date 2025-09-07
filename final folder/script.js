// ===============================
// SCROLL TO TOP BUTTON
// ===============================
const scrollTopBtn = document.getElementById("scrollTopBtn");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      scrollTopBtn.style.display = "block";
    } else {
      scrollTopBtn.style.display = "none";
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===============================
// BLOG FILTER
// ===============================
const navLinks = document.querySelectorAll("nav a");
const blogPosts = document.querySelectorAll(".blog-post");

if (navLinks.length && blogPosts.length) {
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      const category = link.getAttribute("data-category");
      blogPosts.forEach(post => {
        if (category === "all" || post.getAttribute("data-category") === category) {
          post.style.display = "block";
        } else {
          post.style.display = "none";
        }
      });
    });
  });
}

// ===============================
// SCROLL REVEAL
// ===============================
const revealOnScroll = () => {
  blogPosts.forEach(post => {
    const rect = post.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      post.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===============================
// MODAL READ MORE
// ===============================
const modal = document.getElementById("myModal");
const modalTitle = document.getElementById("modalTitle");
const modalFullText = document.getElementById("modalFullText");
const closeModal = document.querySelector(".close");

if (modal && modalTitle && modalFullText && closeModal) {
  document.querySelectorAll(".read-more").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const post = e.target.closest(".blog-post");
      modalTitle.textContent = post.getAttribute("data-title");
      // Use innerHTML if you need formatting
      modalFullText.innerHTML = post.getAttribute("data-full");
      modal.style.display = "block";
    });
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (event) => {
    if (event.target === modal) modal.style.display = "none";
  });
}

