// THEME TOGGLE
const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const icon = themeToggle.querySelector("i");

themeToggle.onclick = () => {
  body.classList.toggle("dark");
  
  if (body.classList.contains("dark")) {
    icon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
};

// Check for saved theme
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
    icon.classList.replace("fa-moon", "fa-sun");
  }
};

// MOBILE MENU (Simulated)
const mobileMenuBtn = document.querySelector(".menu-mobile");
const navLinks = document.querySelector(".nav-links");

if (mobileMenuBtn) {
    mobileMenuBtn.onclick = () => {
        navLinks.classList.toggle("active");
        // Add styles for .nav-links.active in CSS if needed, 
        // but for now let's just keep it simple.
        alert("Mobile menu clicked! (In a real site, this would open a side menu)");
    };
}

// WHATSAPP BOOKING
function bookWhatsApp() {
  let phone = "919876543210";
  let msg = "Hello MedCare, I would like to book an appointment for a consultation.";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
}

// EMERGENCY CALL
function callNow() {
  window.location.href = "tel:+919876543210";
}

// FORM SUBMISSION
function sendForm(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const dept = document.getElementById("department").value;
  const msg = document.getElementById("message").value;

  const text = `*New Appointment Request*%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Department:* ${dept}%0A*Message:* ${msg}`;
  
  // Open WhatsApp with form data
  window.open(`https://wa.me/919876543210?text=${text}`);
  
  alert("Thank you! Redirecting to WhatsApp to confirm your appointment.");
}

// Scroll Reveal Effect (Simple)
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight * 0.75) {
            section.classList.add("reveal");
        }
    });
});

// Adding a bit of CSS for the reveal effect via JS
const style = document.createElement('style');
style.innerHTML = `
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
    }
    section.reveal {
        opacity: 1;
        transform: translateY(0);
    }
    .hero, .navbar, .info-boxes {
        opacity: 1;
        transform: none;
    }
    
    @media (max-width: 992px) {
        .nav-links.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background: var(--bg-white);
            padding: 20px;
            box-shadow: var(--shadow-md);
        }
    }
`;
document.head.appendChild(style);