let image = 0;
let selectedThing = 0;
let selectedCountry = 0;
let selectedYear = 0;
function renderImage() {
    let imageSource = images[image].name;
    document.getElementById("question-image").src = "assets/images/" + imageSource + ".jpg";
}
function renderOptions() {
    let whatSelect = document.getElementById("what-select");
    let whereSelect = document.getElementById("where-select");
    let whenSelect = document.getElementById("when-select");

    whatSelect.innerHTML = ``;
    whereSelect.innerHTML = ``;
    whenSelect.innerHTML = ``;

    for (let index = 0; index < things.length; index++) {
        const thing = things[index];
        whatSelect.innerHTML += `<option onclick="selectThing('${thing}')" value="">${thing}</option>`;
    }
    for (let index = 0; index < countries.length; index++) {
        const country = countries[index];
        whereSelect.innerHTML += `<option onclick="selectCountry('${country}')" value="">${country}</option>`;
    }
    for (let index = 0; index < years.length; index++) {
        const year = years[index];
        whenSelect.innerHTML += `<option onclick="selectYear(${year})" value="">${year}</option>`;
    }
}
function selectThing(index) {
    selectedThing = index;
    console.log(index)
}
function selectCountry(index) {
    selectedCountry = index;
    console.log(index)
}
function selectYear(index) {
    selectedYear = index;
    console.log(index)
}
function checkAnswers() {
    let imageData = images[image];
    let points = 0;
    if(selectedThing == imageData.what || things[selectedThing] == imageData.what){
        points += 1;
        document.getElementById("what-select").style.backgroundColor = "rgb(60, 110, 0)";
    }else{
        document.getElementById("what-select").style.backgroundColor = "rgb(139, 28, 0)";
    }
    if(selectedCountry == imageData.country || countries[selectedCountry] == imageData.country){
        points += 1;document.getElementById("where-select").style.backgroundColor = "green";
    }else{
        document.getElementById("where-select").style.backgroundColor = "red";
    }
    if(selectedYear == imageData.year || years[selectedYear] == imageData.year){
        points += 1;document.getElementById("when-select").style.backgroundColor = "green";
    }else{
        document.getElementById("when-select").style.backgroundColor = "red";
    }
    document.getElementById("what-select").style.color = "white";
    document.getElementById("where-select").style.color = "white";
    document.getElementById("when-select").style.color = "white";
    let sentence = "Wohnst du etwa in der USA?";
    let color = "red";
    if(points >= 2){
        sentence = "Schade.";
        color = "orange";
    }
    if(points >= 2){
        sentence = "Reicht mir.";
        color = "orange";
    }
    if(points >= 3){
        sentence = "Gut gemacht!";
        color = "green";
    }
    document.getElementById("points").textContent = points + "/3 Punkten erreicht. " + sentence;
    document.getElementById("points").style.color = color;
    document.getElementById("nextQuestionButton").style.display = "block";
    document.getElementById("selectAnswersButton").style.display = "none";
}
function nextQuestion(){
    image = Math.floor(Math.random() * images.length)
    console.log(image)
    document.getElementById("nextQuestionButton").style.display = "none";
    document.getElementById("selectAnswersButton").style.display = "block";
    document.getElementById("what-select").style.backgroundColor = "#8d806b";
    document.getElementById("where-select").style.backgroundColor = "#8d806b";
    document.getElementById("when-select").style.backgroundColor = "#8d806b";
    document.getElementById("what-select").style.color = "black";
    document.getElementById("where-select").style.color = "black";
    document.getElementById("when-select").style.color = "black";
    renderImage();
}
renderOptions();
renderImage();
nextQuestion();
