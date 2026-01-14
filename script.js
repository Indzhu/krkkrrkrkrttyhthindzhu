async function loadFact() {
    const factElement = document.getElementById("fact");
    factElement.textContent = "Загрузка...";

    try {
        const response = await fetch("https://catfact.ninja/fact");
        const data = await response.json();
        factElement.textContent = data.fact;
    } catch (error) {
        factElement.textContent = "Ошибка загрузки 😿";
        console.error(error);
    }
}
