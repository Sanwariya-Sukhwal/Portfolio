// ================== MENU TOGGLE ==================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ================== SMOOTH SCROLL ==================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ================== TYPING EFFECT ==================
const text = "I'm a Java Full Stack Developer";
const typingElement = document.getElementById("typing-text");
let index = 0;
let isDeleting = false;
const typingSpeed = 120;
const deletingSpeed = 80;
const delayAtEnd = 1500;

function typeLoop() {
    if (!isDeleting && index < text.length) {
        typingElement.textContent = text.substring(0, index + 1);
        index++;
        setTimeout(typeLoop, typingSpeed);
    } else if (isDeleting && index > 0) {
        typingElement.textContent = text.substring(0, index - 1);
        index--;
        setTimeout(typeLoop, deletingSpeed);
    } else if (!isDeleting && index === text.length) {
        setTimeout(() => { isDeleting = true; typeLoop(); }, delayAtEnd);
    } else if (isDeleting && index === 0) {
        isDeleting = false;
        setTimeout(typeLoop, typingSpeed);
    }
}
window.addEventListener("load", typeLoop);

// ================== DARK/LIGHT MODE ==================
const modeToggle = document.getElementById('mode-toggle');
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    modeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

// ================== EMAILJS FORM SUBMISSION ==================

const form = document.querySelector(".contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);

  status.textContent = "⏳ Sending message...";
  status.style.color = "#555";

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      status.textContent = "✅ Message sent successfully!";
      status.style.color = "green";
      form.reset();
    } else {
      status.textContent = "❌ Something went wrong. Please try again.";
      status.style.color = "red";
    }
  } catch (error) {
    status.textContent = "⚠️ Network error. Try again later.";
    status.style.color = "red";
  }
});