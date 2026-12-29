const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("appointmentForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const animal = document.getElementById("animalType").value;
  const reason = document.getElementById("visitReason").value.trim();
  if (!name || !reason) return;
  const text = {
    fr: ["Bonjour, je souhaite demander un rendez-vous.", "Nom", "Animal", "Motif"],
    ar: ["مرحبًا، أود طلب موعد.", "الاسم", "الحيوان", "سبب الزيارة"],
    en: ["Hello, I would like to request an appointment.", "Name", "Animal", "Reason"]
  }[document.documentElement.lang] || [];
  const message = `${text[0]}
${text[1]}: ${name}
${text[2]}: ${animal}
${text[3]}: ${reason}`;
  window.open(`https://wa.me/213699555765?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
document.getElementById("year").textContent = new Date().getFullYear();
