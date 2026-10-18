const searchinput = document.getElementById("search");

searchinput.addEventListener("input", (event) => {
    const value = formatstring(event.target.value);

    const itens = document.querySelectorAll(".itens .item");
    const noResults = document.getElementById("no-results");

    let hasResults = false;

    if(value !== "") {
        itens.forEach(item => {
            item.style.display = "flex";
        });
    itens.forEach(item => {
        const itemTitle = item.querySelector(".item-title").
        textContent;
        const itemsubtitle = item.querySelector(".item-subtitle").
        textContent;
        if(formatstring(itemTitle).indexOf(value) !==-1 || formatstring(itemsubtitle).indexOf(value) !==-1) {
            item.style.display = "flex";

            hasResults = true;
        }else {
            item.style.display = "none";
        }
    })

    if (hasResults) {
        noResults.style.display = "none";
    } else {
        noResults.style.display = "block";
    }
} else {
    itens.forEach(item => item.style.display = "flex");

    noResults.style.display = "none";
    
}
});

function formatstring(value) {
    return value
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}