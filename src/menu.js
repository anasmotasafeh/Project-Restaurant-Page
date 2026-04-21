

export const menu = () => {
  const content = document.querySelector(".content");
  content.innerHTML = "";
  
  const header = document.createElement("h1");

  const list = document.createElement("ul");
  const li1 = document.createElement("li");
  const li2 = document.createElement("li");
  const li3 = document.createElement("li");

  li1.textContent = "نفرايز ريد";
  li2.textContent = "لودد نفرايز";
  li3.textContent = "نفرايز برجر";

  list.appendChild(li1);
  list.appendChild(li2);
  list.appendChild(li3);

  header.textContent = "القائمة";

  content.appendChild(header);
  content.appendChild(list);
};