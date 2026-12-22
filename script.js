// اكتب بريدكم بين علامتي التنصيص قبل النشر
js
const CONTACT_EMAIL = "xxalharbi66@gmail.com";

const form = document.getElementById("contact");
if (form) {
  if (CONTACT_EMAIL) {
    document.getElementById("mail").textContent = "أو راسلنا مباشرة: " + CONTACT_EMAIL;
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!CONTACT_EMAIL) {
      document.getElementById("status").textContent = "نموذج التواصل غير مفعّل بعد.";
      return;
    }
    const v = (id) => document.getElementById(id).value;
    location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(v("s")) +
      "&body=" + encodeURIComponent(v("m") + "\n\n" + v("n"));
  });
}
