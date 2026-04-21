

export const home = () => {
  const content = document.querySelector(".content");
  content.innerHTML = "";

  const header = document.createElement("h1");
  const image = document.createElement("img");
  const parag = document.createElement("p");

  header.textContent = "Nfrise Resturant";
  parag.textContent = "بنعمل احسن بطاطس";

  content.appendChild(header);
  content.appendChild(image);
  content.appendChild(parag);
};