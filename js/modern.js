// Modern CV - JavaScript
// Simple interactivity and smooth navigation

document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for navigation links
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && document.querySelector(href)) {
        e.preventDefault();
        const target = document.querySelector(href);
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Add active class to navigation based on scroll position
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    // Update active nav items if needed
    const navLinks = document.querySelectorAll('.footer-nav a[href^="#"]');
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  // Print functionality
  const printLink = document.querySelector('a[title="Print CV"]');
  if (printLink) {
    printLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.print();
    });
  }

  // Mobile menu toggle if needed
  const header = document.querySelector(".header");
  if (header) {
    // Add any mobile-specific functionality here
  }
});

// Add active class styling
const style = document.createElement("style");
style.textContent = `
    .footer-nav a.active {
        color: #667eea;
        border-bottom: 2px solid #667eea;
    }
`;
document.head.appendChild(style);
// Download CV function
function downloadCV() {
  const printWindow = window.open("", "", "height=600,width=800");

  // Create a simplified version with minimal styling
  let htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Tran Quoc Truong - Intern Full Stack Developer</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { 
                    font-family: Arial, sans-serif; 
                    line-height: 1.6; 
                    color: #000; 
                    background: #fff;
                    padding: 20px;
                }
                h1 { font-size: 28px; margin: 20px 0 5px 0; text-align: center; }
                h2 { font-size: 16px; margin: 20px 0 10px 0; border-bottom: 1px solid #000; padding-bottom: 5px; }
                h3 { font-size: 14px; margin: 10px 0 5px 0; font-weight: bold; }
                p { margin: 5px 0; font-size: 13px; }
                ul, ol { margin-left: 20px; margin: 5px 0; }
                li { font-size: 13px; margin: 3px 0; }
                .section { margin-bottom: 20px; }
                strong { font-weight: bold; }
                .subtitle { text-align: center; margin-bottom: 20px; font-size: 14px; }
                .small-text { color: #666; font-size: 12px; margin-top: 5px; }
            </style>
        </head>
        <body>
    `;

  // Add header
  htmlContent += "<h1>TRAN QUOC TRUONG</h1>";
  htmlContent += '<p class="subtitle">INTERN FULL STACK DEVELOPER</p>';

  // Extract and format each section
  const sections = document.querySelectorAll("section[id]");

  sections.forEach((section) => {
    const id = section.getAttribute("id");
    if (id === "header") return;

    const sectionTitle = section.querySelector("h2");
    if (!sectionTitle) return;

    htmlContent += '<div class="section">';
    htmlContent += "<h2>" + sectionTitle.textContent.trim() + "</h2>";

    if (id === "about") {
      const introText = section.querySelector(".intro-text");
      if (introText) {
        htmlContent += "<p>" + introText.textContent.trim() + "</p>";
      }

      const expertiseBoxes = section.querySelectorAll(".expertise-box");
      if (expertiseBoxes.length > 0) {
        htmlContent += "<h3>Expertise</h3>";
        expertiseBoxes.forEach((box) => {
          const title = box.querySelector("h4")?.textContent.trim() || "";
          const desc = box.querySelector("p")?.textContent.trim() || "";
          htmlContent += "<p><strong>" + title + ":</strong> " + desc + "</p>";
        });
      }
    } else if (id === "skills") {
      const categories = section.querySelectorAll(".skill-category");
      categories.forEach((cat) => {
        const catTitle = cat.querySelector("h3")?.textContent.trim() || "";
        const skills = Array.from(cat.querySelectorAll("li"))
          .map((li) => li.textContent.trim())
          .join(", ");
        htmlContent +=
          "<p><strong>" + catTitle + ":</strong> " + skills + "</p>";
      });
    } else if (id === "projects") {
      const items = section.querySelectorAll(".experience-item");
      items.forEach((item, idx) => {
        const title = item.querySelector("h3")?.textContent.trim() || "";
        const period = item.querySelector(".period")?.textContent.trim() || "";
        const company =
          item.querySelector(".company")?.textContent.trim() || "";
        const paragraphs = item.querySelectorAll("p");
        const desc =
          paragraphs.length > 1 ? paragraphs[1].textContent.trim() : "";
        const tech =
          item.querySelector(".tech-stack")?.textContent.trim() || "";

        if (idx > 0)
          htmlContent +=
            '<hr style="border: none; border-top: 1px solid #ccc; margin: 15px 0;">';
        htmlContent +=
          "<p><strong>" +
          title +
          "</strong> " +
          (period ? "(" + period + ")" : "") +
          "</p>";
        if (company) htmlContent += "<p>" + company + "</p>";
        if (desc) htmlContent += "<p>" + desc + "</p>";
        if (tech) htmlContent += '<p class="small-text">' + tech + "</p>";
      });
    } else if (id === "education") {
      const card = section.querySelector(".education-card");
      if (card) {
        const title = card.querySelector("h3")?.textContent.trim() || "";
        const school = card.querySelector(".school")?.textContent.trim() || "";
        const details =
          card.querySelector(".details")?.textContent.trim() || "";
        const desc =
          card.querySelector(".description")?.textContent.trim() || "";

        if (title) htmlContent += "<p><strong>" + title + "</strong></p>";
        if (school) htmlContent += "<p>" + school + "</p>";
        if (details) htmlContent += "<p>" + details + "</p>";
        if (desc) htmlContent += "<p>" + desc + "</p>";
      }
    } else if (id === "contact") {
      const items = section.querySelectorAll(".contact-item");
      items.forEach((item) => {
        const title = item.querySelector("h3")?.textContent.trim() || "";
        const text = item.querySelector("p")?.textContent.trim() || "";
        htmlContent += "<p><strong>" + title + ":</strong> " + text + "</p>";
      });
    }

    htmlContent += "</div>";
  });

  htmlContent += "</body></html>";

  printWindow.document.write(htmlContent);
  printWindow.document.close();

  setTimeout(() => {
    printWindow.print();
  }, 250);
}
