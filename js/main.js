/******Hotspothaand*/
const haand = document.querySelector("#hotspotHaand");

console.log(haand);

haand.addEventListener("mouseover", mouseOverHead);

function mouseOverHead() {
  console.log("mouseOverHead");
  haand.style.fill = "blue";
}

haand.addEventListener("mouseout", mouseOutHead);

function mouseOutHead() {
  console.log("mouseOutHead");
  haand.style.fill = "red";
}

haand.addEventListener("click", clickHaand);
function clickHaand() {
  console.log("clickHaand");
  document.querySelector(".info-text > h2").textContent = "Sværd!";
  document.querySelector(".info-text > article > p").textContent = "";
  document.querySelector("#efficiency").innerHTML = "<h3>Tag dit sværd!</h3> <p>Du tager dit eget sværd frem og og peger det mod ridderen</p>";
  document.querySelector("#requirement").innerHTML = "<h3>Fare!</h3> <p>Pas på! Han holder sværdet i en aggressiv position. Er han en fjende eller prøver han bare at beskytte sig selv</p>";
}

/******Hotspothoved*/
const hoved = document.querySelector("#hotspotHoved");

console.log(hoved);

hoved.addEventListener("mouseover", mouseOverHoved);

function mouseOverHoved() {
  console.log("mouseOverHoved");
  hoved.style.fill = "blue";
}

hoved.addEventListener("mouseout", mouseOutHoved);

function mouseOutHoved() {
  console.log("mouseOutHoved");
  hoved.style.fill = "red";
}

hoved.addEventListener("click", clickHoved);
function clickHoved() {
  console.log("clickHaand");
  document.querySelector(".info-text > h2").textContent = "Hoved";
  document.querySelector(".info-text > article > p").textContent = "Ridderen er måske venlig. Det kunne godt ligne at han er forvirret og prøver at forsvare sig selv.";
  document.querySelector("#efficiency").innerHTML = "<h3>Snak</h3> <p>Ridderen er venlig og han fortæller sit navn og han har ingen ide om hvor han er.</p>";
  document.querySelector("#requirement").innerHTML = "<h3>Forvirret</h3> <p>Ridderen er meget forvirret. Han har aldrig set en bil eller overhovedet en vej og spørg om du kan hjælpe ham.</p>";
}

/******HotspotBen*/
const ben = document.querySelector("#hotspotBen");

console.log(ben);

ben.addEventListener("mouseover", mouseOverBen);
function mouseOverBen() {
  console.log("mouseOverBen");
  ben.style.fill = "blue";
}

ben.addEventListener("mouseout", mouseOutBen);
function mouseOutBen() {
  console.log("mouseOutBen");
  ben.style.fill = "red";
}

ben.addEventListener("click", clickBen);
function clickBen() {
  console.log("clickBen");
  document.querySelector(".info-text > h2").textContent = "Ben";
  document.querySelector(".info-text > article > p").textContent = "Det ligner at rustning gør ham langsomere og at du kan løbe hurtigere end ridderen";
  document.querySelector("#efficiency").innerHTML = "<h3>Løb!</h3> <p>Du løbber så hurtigt du kan og ridderen løbber efter dig. Men han er for langsom og du når væk.</p>";
  document.querySelector("#requirement").innerHTML = "<h3>Forvirret</h3> <p>Ridderen kigger forvirret rundt og du tvivler igen om han er farlig eller venlig.</p>";
}

/****fadein */
document.querySelector("#text-info").classList.add("fadeIn");
