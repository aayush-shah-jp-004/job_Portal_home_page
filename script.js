const homePage = document.getElementById("homePage");
const applyPage = document.getElementById("applyPage");

function router() {
    const path = location.hash.replace("#", "") || "/";

    if (path === "/apply") {
        homePage.style.display = "none";
        applyPage.style.display = "flex";
    } else {
        homePage.style.display = "flex";
        applyPage.style.display = "none";
    }
}

document.addEventListener("click", function(e){
    if(e.target.closest(".aply button")){
        location.hash = "/apply";
    }

    if(e.target.id === "goBack"){
        location.hash = "/";
    }
});

window.addEventListener("hashchange", router);
window.addEventListener("load", router);


const searchInput = document.querySelector(".first-box");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const companyName = card.querySelector(".company-name").innerText.toLowerCase();

        if (companyName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});