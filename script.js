// ================== MENU TOGGLE ==================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });
}


// ================== SMOOTH SCROLL ==================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href").substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ================== TYPING EFFECT ==================

const roles = [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Backend Developer",
    "Software Engineer"
];

const typingElement = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingElement.textContent = currentRole.substring(0, charIndex++);
        
        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent = currentRole.substring(0, charIndex--);

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

window.addEventListener("load", typeEffect);


// ================== DARK / LIGHT MODE ==================

const modeToggle = document.getElementById("mode-toggle");

if (modeToggle) {

    modeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            modeToggle.textContent = "☀️";
        } else {
            modeToggle.textContent = "🌙";
        }

    });

}


// ================== CONTACT FORM ==================

const form = document.querySelector(".contact-form");
const status = document.getElementById("form-status");

if (form) {

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const data = new FormData(form);

        status.textContent = "⏳ Sending message...";
        status.style.color = "#555";

        try {

            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    Accept: "application/json"
                }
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

}

// --------------------- chatbot-----------------
// ================= CHATBOT =================

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotBox = document.getElementById("chatbot-box");
const chatbotClose = document.getElementById("chatbot-close");

const chatbotInput = document.getElementById("chatbot-input");
const chatbotSend = document.getElementById("chatbot-send");
const chatbotMessages = document.getElementById("chatbot-messages");


// ===== OPEN / CLOSE CHATBOT =====

if (chatbotToggle) {

    chatbotToggle.onclick = () => {

        chatbotBox.style.display =
            chatbotBox.style.display === "flex" ? "none" : "flex";

    };

}

if (chatbotClose) {

    chatbotClose.onclick = () => {

        chatbotBox.style.display = "none";

    };

}


// ===== SEND MESSAGE FUNCTION =====

function sendMessage() {

    const message = chatbotInput.value.trim();

    if (!message) return;

    // Create user message
    const userMsg = document.createElement("div");
    userMsg.className = "user-message";
    userMsg.textContent = message;

    chatbotMessages.appendChild(userMsg);

    // Auto scroll
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    chatbotInput.value = "";

    // Bot reply delay
    setTimeout(() => {

        const botMsg = document.createElement("div");
        botMsg.className = "bot-message";
        botMsg.textContent = getBotReply(message);

        chatbotMessages.appendChild(botMsg);

        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    }, 500);

}


// ===== SEND BUTTON CLICK =====

chatbotSend.addEventListener("click", sendMessage);


// ===== ENTER KEY SUPPORT =====

chatbotInput.addEventListener("keypress", function(e) {

    if (e.key === "Enter") {

        sendMessage();

    }

});


// ===== BOT RESPONSE LOGIC =====

function getBotReply(message) {

    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello 👋 Welcome to Sanwariya's portfolio. You can ask about skills, projects, or contact details.";
    }

    if (message.includes("sanwariya") || message.includes("about")) {
        return "Sanwariya Lal Sukhwal is a Java Full Stack Developer skilled in Java, Spring Boot, Hibernate, SQL, HTML, CSS, JavaScript, and modern backend development.";
    }

    if (message.includes("skills") || message.includes("technology")) {
        return "Sanwariya works with Java, Spring Boot, Hibernate, SQL, HTML, CSS, JavaScript, Git, GitHub, Postman, and REST APIs.";
    }

    if (message.includes("projects") || message.includes("project")) {
        return "His main projects include Todo Task Manager, Event Management System, and EasyLearn Website.";
    }

    if (message.includes("contact") || message.includes("email") || message.includes("phone")) {
        return "You can contact him at 📧 sanwariyasukhwals@gmail.com or 📱 +91 8824833861.";
    }

    if (message.includes("github")) {
        return "Visit his GitHub profile: https://github.com/Sanwariya-Sukhwal";
    }

    if (message.includes("linkedin")) {
        return "Visit his LinkedIn profile: https://www.linkedin.com/in/sanwariya02";
    }

    if (message.includes("experience")) {
        return "Sanwariya has experience developing backend applications using Java, Spring Boot, Hibernate, and SQL databases.";
    }

    if (message.includes("education")) {
        return "Sanwariya completed his MCA from Mohanlal Sukhadia University, Udaipur.";
    }

    return "Sorry, I didn't understand. Try asking about Sanwariya, skills, projects, contact, GitHub, or LinkedIn.";

}

