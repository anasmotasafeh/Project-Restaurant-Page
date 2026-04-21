
import theimage from "./k.jpeg";

export function load(){
  const content = document.querySelector(".content");
  content.innerHTML = "";

  const header = document.createElement("h1");
  const image = document.createElement("img");
  const parag = document.createElement("p");

  header.textContent = "Nfrise Resturant";
  image.src = theimage;
  parag.textContent = "كل بطاطس رائعه جدا يا روش";

  content.appendChild(header);
  content.appendChild(image);
  content.appendChild(parag);
};