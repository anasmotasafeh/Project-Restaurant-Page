

export const contact = () => {
  const content = document.querySelector(".content");
  content.innerHTML = "";

  const header = document.createElement("h1");

  const parag = document.createElement("p");



  header.textContent = "contact";
  parag.textContent = "contact us on 0101294893"

  content.appendChild(header);
  content.appendChild(parag);
};