// sentence count
document.getElementById("Execute").onclick = function() {
    let sentence = document.getElementById("sentence").value;

    // Remove special characters
    sentence = sentence.replace(/[^a-zA-Z0-9\s]/g, "");

    // Split words and remove empty strings
    let words = sentence.split(" ").filter(word => word !== "");

    //  this one Counts words
    let count = words.length;

    //  this one Displays count
    document.getElementById("sent-count").value = count;

    //  this one Displays words underlined
    let output = words.map(word => "<u>" + word + "</u>").join(" ");
    document.getElementById("words").innerHTML = output;
};

// to do list 
let removedCount = 0;

// this code Handles Add button click
document.getElementById("add").onclick = function() {
    let text = document.getElementById("item").value.trim();
    if (text === "") return; // ignore empty input

    let li = document.createElement("li");
    li.textContent = text;
    document.getElementById("list").appendChild(li);

    updateColours(); // alternate colors
    document.getElementById("item").value = "";
};

// this code Handles Remove button click
document.getElementById("remove").onclick = function() {
    let text = document.getElementById("item").value.trim().toLowerCase();

    // this code Gets current list items
    let items = document.querySelectorAll("#list li");

    for (let i = 0; i < items.length; i++) {
        if (items[i].textContent.toLowerCase() === text) {
            let removed = items[i].textContent;
            items[i].remove();
            removedCount++;

            //  this block of code shows removed items
            document.getElementById("removed-items").innerHTML +=
                "<p style='color:red;font-weight:bold'>" + removed + "</p>";

            //basically this one  Updates removed count
            document.getElementById("removed-count").innerHTML =
                "<span style='color:green'>" + removedCount + " item(s) removed</span>";

            break; // remove only first match
        }
    }

    updateColours();
    document.getElementById("item").value = "";
};


function updateColours() {
    let items = document.querySelectorAll("#list li");
    for (let i = 0; i < items.length; i++) {
        items[i].style.backgroundColor = (i % 2 === 0) ? "white" : "yellow";
    }
}