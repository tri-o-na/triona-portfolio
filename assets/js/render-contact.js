// render-contact.js
document.addEventListener("DOMContentLoaded", () => {
  const d = PORTFOLIO;

  // Contact rows
  document.querySelector(".contact-items").innerHTML = `
    <a href="mailto:${d.contact.email}" class="contact-item">
      <span class="contact-label">Email</span>
      <span class="contact-value">${d.contact.email}</span>
      <span class="contact-arrow">&rarr;</span>
    </a>
    <a href="${d.contact.linkedin.url}" target="_blank" rel="noreferrer" class="contact-item">
      <span class="contact-label">LinkedIn</span>
      <span class="contact-value">${d.contact.linkedin.label}</span>
      <span class="contact-arrow">&rarr;</span>
    </a>
    <a href="${d.contact.github.url}" target="_blank" rel="noreferrer" class="contact-item">
      <span class="contact-label">GitHub</span>
      <span class="contact-value">${d.contact.github.label}</span>
      <span class="contact-arrow">&rarr;</span>
    </a>
    <a href="${d.contact.resume.url}" class="contact-item">
      <span class="contact-label">Resume</span>
      <span class="contact-value">${d.contact.resume.label}</span>
      <span class="contact-arrow">&rarr;</span>
    </a>
    `;

  // Right panel
  document.querySelector(".contact-quote").textContent = `"${d.tagline}"`;
  document.querySelector(".contact-location").textContent =
    `${d.location} · ${d.languages.join(" & ")}`;
});
