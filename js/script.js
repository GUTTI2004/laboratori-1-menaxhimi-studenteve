const formulari = document.getElementById("studentForm");
const fushaEmrit = document.getElementById("emri");
const lista = document.getElementById("lista");

formulari.addEventListener("submit", function (event) {
  event.preventDefault();

  const emri = fushaEmrit.value.trim();

  if (emri === "") {
    return;
  }

  // Krijojmë elementin e studentit
  const studenti = document.createElement("li");

  // Emri i studentit
  const emriStudentit = document.createElement("span");
  emriStudentit.textContent = emri;

  // Butoni Fshi
  const butoniFshi = document.createElement("button");
  butoniFshi.textContent = "Fshi";
  butoniFshi.type = "button";
  butoniFshi.className = "btn-fshi";

  butoniFshi.addEventListener("click", function () {
    studenti.remove();
  });

  studenti.appendChild(emriStudentit);
  studenti.appendChild(butoniFshi);
  lista.appendChild(studenti);

  formulari.reset();
  fushaEmrit.focus();
});