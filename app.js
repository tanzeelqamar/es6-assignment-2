let brands = {
  Samsung: ["Galaxy S22", "Galaxy A53", "Galaxy Note 20"],
  Apple: ["iPhone 14", "iPhone 13", "iPhone SE"],
  Vivo: ["Vivo V23", "Vivo Y21", "Vivo X70"]
};

let brandBtn = document.getElementById("brandBtn");
let modelBtn = document.getElementById("modelBtn");
let brandMenu = document.getElementById("brandMenu");
let modelMenu = document.getElementById("modelMenu");
let searchBtn = document.getElementById("searchBtn");
let result = document.getElementById("result");

let selectedBrand = "";
let selectedModel = "";

// Select brand
brandMenu.querySelectorAll("a").forEach(item => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    selectedBrand = this.textContent.trim();
    brandBtn.textContent = selectedBrand;

    // Reset models after clicking on another brand
    modelBtn.textContent = "Choose Model";
    modelMenu.innerHTML = "";
    selectedModel = "";

    if (brands[selectedBrand]) {
      brands[selectedBrand].forEach(model => {
        let li = document.createElement("li");
        let a = document.createElement("a");
        a.classList.add("dropdown-item");
        a.href = "#";
        a.textContent = model;
        a.addEventListener("click", function (e) {
          e.preventDefault();
          selectedModel = model;
          modelBtn.textContent = selectedModel;
        });
        li.appendChild(a);
        modelMenu.appendChild(li);
      });
    }
  });
});

// Search Button
searchBtn.addEventListener("click", function () {
  if (selectedBrand && selectedModel) {
    result.innerHTML = `<div class="alert alert-success">${selectedBrand}
     Model: ${selectedModel}</div>`;
  } else {
    result.innerHTML = `<div class="alert alert-danger">Please select both brand and model.</div>`;
  }
});
