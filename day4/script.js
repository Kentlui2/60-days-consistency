const title = document.querySelector("#title");
const para  = document.querySelector("p");
const saveBtn = document.querySelector("#saveBtn");

title.textContent = "nigga";
title.style.color = "red";
saveBtn.style.padding = "30px";
saveBtn.style.color = "blue";
saveBtn.style.font = "sans-serif";
para.style.fontFamily = "arial";



saveBtn.addEventListener("click", () => {
    saveBtn.textContent = "SIKE!";
});

para.addEventListener("click", () => {
    para.textContent = "i cant move on from you, i think if i let this go i will yearn for you forever and that scares me. i wish i knew how much i liked you, how i would risk everything for you. but i guess we'll never know now. take care, ganda."
});

title.addEventListener("click", ()=> {
    title.textContent = "Dear, Historia";
})