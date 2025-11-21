document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("sendBtn");
  btn.addEventListener("click", updateSummary);
});

function updateSummary() {
  const firstName = document.getElementById("f-name").value;
  const lastName = document.getElementById("l-name").value;
  const email = document.getElementById("e-mail").value;
  const phone = document.getElementById("nr").value;

  const talkToKnight = document.getElementById("ja").checked ? "Ja" : document.getElementById("nej").checked ? "Nej" : "Ikke valgt";

  const message = document.getElementById("a").value;

  const summary = document.querySelector("#form-summary article");

  summary.innerHTML = `
    <p><strong>Navn:</strong> ${firstName} ${lastName}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Telefon:</strong> ${phone}</p>
    <p><strong>Vil du snakke med en ridder?</strong> ${talkToKnight}</p>
    <p><strong>Hvad gjorde du?</strong> ${message}</p>
  `;
}
