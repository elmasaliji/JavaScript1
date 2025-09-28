document.getElementById("greetBtn").addEventListener("click", function() {
    const name = document.getElementById("nameInput").value.trim();
    const greeting = document.getElementById("greeting");

    if(name) {
        greeting.textContent = `Hallo, ${name}! Schön dich zu sehen!`;
    } else {
        greeting.textContent = "Bitte gib deinen Namen ein.";
    }
});
