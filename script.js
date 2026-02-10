const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (id && typeof PRODUCTS !== "undefined") {
  const p = PRODUCTS[id];
  if (p) {
    document.getElementById("name").textContent = p.name;
    document.getElementById("desc").textContent = p.desc;
    document.getElementById("price").textContent = "$" + p.price;

    const ul = document.getElementById("specs");
    p.specs.forEach(s => {
      const li = document.createElement("li");
      li.textContent = s;
      ul.appendChild(li);
    });

    document.getElementById("checkoutLink").href = "checkout.html";
  }
}