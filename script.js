const mapContainer = document.getElementById("map-container");
const output = document.getElementById("output");

const countries = [
  { name: "United States", top: "30%", left: "12%" },
  { name: "Canada", top: "25%", left: "15%" },
  { name: "Mexico", top: "40%", left: "15%" },
  { name: "Brazil", top: "55%", left: "40%" },
  { name: "Argentina", top: "70%", left: "45%" },
  { name: "United Kingdom", top: "25%", left: "45%" },
  { name: "France", top: "30%", left: "50%" },
  { name: "Germany", top: "28%", left: "52%" },
  { name: "Italy", top: "35%", left: "55%" },
  { name: "Spain", top: "35%", left: "47%" },
  { name: "Russia", top: "20%", left: "60%" },
  { name: "China", top: "40%", left: "72%" },
  { name: "Japan", top: "45%", left: "78%" },
  { name: "India", top: "50%", left: "65%" },
  { name: "South Africa", top: "65%", left: "60%" },
  { name: "Egypt", top: "45%", left: "50%" },
  { name: "Nigeria", top: "55%", left: "45%" },
  { name: "Kenya", top: "60%", left: "52%" },
  { name: "Australia", top: "75%", left: "85%" },
  { name: "New Zealand", top: "80%", left: "90%" },
  { name: "South Korea", top: "40%", left: "75%" },
  { name: "Indonesia", top: "55%", left: "80%" },
  { name: "Pakistan", top: "45%", left: "68%" },
  { name: "Bangladesh", top: "48%", left: "70%" },
  { name: "Vietnam", top: "50%", left: "73%" },
  { name: "Thailand", top: "52%", left: "70%" },
  { name: "Saudi Arabia", top: "45%", left: "60%" },
  { name: "Turkey", top: "35%", left: "58%" },
  { name: "Iran", top: "40%", left: "63%" },
  { name: "Israel", top: "38%", left: "56%" }
];


countries.forEach(country => {
  const btn = document.createElement("button");
  btn.classList.add("country-btn");
  btn.style.top = country.top;
  btn.style.left = country.left;
  btn.setAttribute("data-name", country.name);
  btn.textContent = country.name;
  mapContainer.appendChild(btn);

  btn.addEventListener("click", () => {
    
    document.querySelectorAll(".country-btn").forEach(b => b.classList.remove("active"));
    
    btn.classList.add("active");
    
    output.textContent = country.name;
    speakCountry(country.name);
  });
});

function speakCountry(name) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(name);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  }
}