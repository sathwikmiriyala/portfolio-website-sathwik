// Contact form handler
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const status = document.getElementById("formStatus");
  status.textContent = "✅ Thanks for reaching out! I'll reply soon.";
  status.style.color = "#0097a7";
  this.reset();
});

// Smooth scroll for nav links
document.querySelectorAll("header nav a").forEach(link => {
  link.addEventListener("click", function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
