// Edit only the URL for each ministry below. Paste its own Google Form or other approved form link.
// Leave a URL empty until the form is ready. The site will display "Form coming soon."
const HOSANNA_MINISTRY_LINKS = {
  sundayWorship: "#visit",
  logosBibleStudy: "/calendar.html",
  smallGroups: "",
  baptism: "",
  rooted: "",
  prayer: "",
  serve: ""
};
(() => {
  document.querySelectorAll("#celebrate [data-ministry-link]").forEach(link => {
    const url = (HOSANNA_MINISTRY_LINKS[link.dataset.ministryLink] || "").trim();
    let valid = false;
    try { const dest = new URL(url, location.href); valid = !!url && ["https:", "http:"].includes(dest.protocol); } catch {}
    if (valid) {
      link.setAttribute("href", url);
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("tabindex", "-1");
    }
    const pending = link.parentElement.querySelector(".ministry-form-pending");
    if (pending) pending.hidden = valid;
  });
})();
