// Edit only the URL for each ministry below. Paste its own Google Form or other approved form link.
// Leave a URL empty until the form is ready. The site will display "Form coming soon."
const HOSANNA_MINISTRY_LINKS = {
  sundayWorship: "https://docs.google.com/forms/d/e/1FAIpQLSd45gwAMSFIraKsJE2zddARIE_JJw0U3eHB23oQVEHfBgZFDw/viewform?usp=publish-editor",
  logosBibleStudy: "https://docs.google.com/forms/d/e/1FAIpQLSdP0OatTBNjKZXOGRqcDdALBIiWPSel709llFWl72ahtb1Kng/viewform?usp=publish-editor",
  smallGroups: "https://docs.google.com/forms/d/e/1FAIpQLSc9HR7h_bYWDzoWceE13yc_ry7teIJICOaAu1fztTC6hH5xQw/viewform?usp=publish-editor",
  baptism: "https://docs.google.com/forms/d/e/1FAIpQLSc3ynOr1GSIPZwpfQ5xj_ojzhlWCtHhlsc-dF7LvP9DjmHwGQ/viewform?usp=publish-editor",
  rooted: "https://docs.google.com/forms/d/e/1FAIpQLSelgX4hEYeg8drjeiBS9FylA8KICfIZq01QWjZOXlm84SQjwA/viewform?usp=publish-editor",
  prayer: "https://docs.google.com/forms/d/e/1FAIpQLSfrsWAj3a0nxEFLdQbY_vhliNgRigaZ-PV7pnY2wGnT375olg/viewform?usp=publish-editor",
  serve: "https://docs.google.com/forms/d/e/1FAIpQLSeXWWqVLBuVaejG4drSm2wpdtfY3vxVHNC2q2XHlQA4OKqgbQ/viewform?usp=publish-editor"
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
