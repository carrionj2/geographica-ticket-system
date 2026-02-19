const airlines = {
    "Conviasa": "logos/conviasa.png",
    "Copa Airlines": "logos/copa.png",
    "Avianca": "logos/avianca.png",
    "LATAM": "logos/latam.png"
};

function loadAirlines(){
    const select = document.getElementById("airlineSelect");

    Object.keys(airlines).forEach(name=>{
        let option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
    });

    select.addEventListener("change", ()=>{
        document.getElementById("airlineLogo").src = airlines[select.value];
    });
}
