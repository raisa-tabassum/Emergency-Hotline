function getElement(id) {
  const element = document.getElementById(id);
  return element;
}
// heart counting
const heartCount = getElement("hearts-count");

const heartIcons = document.querySelectorAll(".heart-icon");

for (const icon of heartIcons) {
  icon.addEventListener("click", function () {
    let quantity = heartCount.innerText;
    const currentQuantity = Number(quantity) + 1;
    heartCount.innerText = currentQuantity;
    /* // icon style change
        icon.classList.remove("fa-regular","text-gray-400")
        icon.classList.add("fa-solid","text-red-500") */
  });
}
// Call Buttons function
const coinsCount = getElement("coins-count");
const callButtons = document.querySelectorAll(".call-btn");

for (const button of callButtons) {
  button.addEventListener("click", function (e) {
    // coins using
    let coins = Number(coinsCount.innerText);

    if (coins <= 20) {
      alert("❌ Not Enough Coins!( Minium 20 coins needed)");
      return;
    }
    coinsCount.innerText = coins - 20;

    const callButton = e.target;
    // card data
    const card = callButton.parentNode.parentNode.parentNode;
    const callContact = card.querySelector("h2").innerText;
    const callNumber = card.querySelector("p.text-3xl").innerText;

    alert("📞" + callContact + " " + callNumber + "...");
    // add time
    const now = new Date();
    const time = now.toLocaleTimeString();

    const historyList = document.getElementById("history-list");
    const div = document.createElement("div");
    div.className =
      "flex justify-between items-center bg-gray-50 p-3 rounded-xl mb-2 mt-5 text-lg shadow";
    div.innerHTML = `
            <div>
                <b>${callContact}</b> <br>
                <span class="text-gray-500">${callNumber}</span>
            </div>
            <span class="text-gray-800 font-semibold">${time}</span>
        `;

    historyList.appendChild(div);
  });
  getElement("clear-btn").addEventListener("click", function () {
    const historySection = getElement("history-list");
    historySection.innerHTML = "";
  });
}
// copy counting
const copyCount = getElement("copy-count");

const copyBtns = document.querySelectorAll(".copy-btn");

for (const button of copyBtns) {
  button.addEventListener("click", function (e) {
    let quantity = copyCount.innerText;
    const currentQuantity = Number(quantity) + 1;
    copyCount.innerText = currentQuantity;

    const copyBtn = e.target;
    const card = copyBtn.parentNode.parentNode.parentNode;
    const hotlineNumber = card.querySelector("p.text-3xl").innerText;

    navigator.clipboard
      .writeText(hotlineNumber)
      .then(() => {
        alert(`✅ Hotline Number Copied: ${hotlineNumber}`);
      })
      .catch(() => {
        alert("❌ Failed to copy!");
      });
  });
}
