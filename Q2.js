let list = document.getElementById("list");
let input = document.getElementById("item");
let addBtn = document.getElementById("add");
let removeBtn = document.getElementById("remove");

let removedItemsDiv = document.getElementById("removedItems");
let removedCountDiv = document.getElementById("removedCount");

let removedCount = 0;


//function for colors
function updateColors() {
    let items = list.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {
        if (i % 2 === 0) {
            items[i].style.backgroundColor = "white";
        } else {
            items[i].style.backgroundColor = "yellow";
        }
    }
}


//adding functionality to buttons
addBtn.onclick = function () {

    let text = input.value.trim();

    if (text !== "") {

        let words = text.split(" ");

        for (let i = 0; i < words.length; i++) {
            let li = document.createElement("li");
            li.textContent = words[i];
            list.appendChild(li);
        }

        updateColors();
    }

     input.value = "";
};

removeBtn.onclick = function () {

    let text = input.value.trim().toLowerCase();
    let items = list.getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {

        if (items[i].textContent.toLowerCase() === text) {

            //remove item

            let removedText = items[i].textContent;

            list.removeChild(items[i]);

            let removedItem = document.createElement("p");
            removedItem.textContent = removedText;
            removedItem.style.color = "red";
            removedItem.style.fontWeight = "bold";

            removedItemsDiv.appendChild(removedItem);

            removedCount++;

            removedCountDiv.textContent = "Items removed: " + removedCount;
            removedCountDiv.style.color = "green";

            break;
        }
    }

    updateColors();
    input.value = "";
};