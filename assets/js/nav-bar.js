document.addEventListener("DOMContentLoaded", () => {
  const navPlaceholder = document.getElementById("main-nav");
  if (!navPlaceholder) return;

  const pages = [
    { label: "Home",       href: "home.html",       icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
    { label: "Projects",   href: "projects.html",   icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>' },
    { label: "Experience", href: "experience.html", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>' },
    { label: "Skills",     href: "skills.html",     icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>' },
    { label: "Education",  href: "education.html",  icon: '<svg class="nav-icon-education" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>' },
    { label: "Contact",    href: "contact.html",    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' },
  ];

  const currentPath = window.location.pathname;

  function isActive(href) {
    const page = href.split(".")[0]; // e.g. "home", "projects"
    // project-detail should highlight Projects
    if (currentPath.includes("project-detail")) return href === "projects.html";
    // home.html should match root path
    if (page === "home" && (currentPath.endsWith("/") || currentPath.endsWith("index.html"))) return true;
    return currentPath.includes(page);
  }

  // Desktop tabs
  const tabsHtml = pages.map(p => `
    <li><a href="${p.href}"${isActive(p.href) ? ' class="active"' : ''}>${p.label}</a></li>
  `).join("");

  // Mobile icon bar
  const mobileIconsHtml = pages.map(p => `
    <a href="${p.href}" class="nav-mobile-icon${isActive(p.href) ? ' active' : ''}" title="${p.label}">
      ${p.icon}
    </a>
  `).join("");

  navPlaceholder.innerHTML = `
    <a class="nav-logo" href="home.html">
      <img class="nav-logo-favicon" src="assets/images/favicon-butterfly.png" alt="">
      <span>Triona Lee</span>
    </a>
    <ul class="nav-tabs">${tabsHtml}</ul>
    <div class="nav-mobile-icons">${mobileIconsHtml}</div>
  `;
});