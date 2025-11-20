
async function mistralChat(prompt) {
    const apiKeyValue = document.querySelector(".apiKey").value;

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKeyValue}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "ministral-8b-2410",
            messages: [
                {role: "system", content: "You are a concise cooking assistant."},
                {role: "user", content: prompt}
            ],
            temperature: 0.7,
            max_tokens: 512
        })
    });

    const data = await response.json();
    return data.choices[0].message.content;
}


const button = document.querySelector("button");
button.addEventListener("click", async () => {

    const flavorValue = document.querySelector(".flavor").value;
    const budgetValue = document.querySelector(".budget").value;
    const calorieGoalValue = document.querySelector(".calorie-goal").value;
    const portionValue = document.querySelector(".portion").value;

    const outputDiv = document.getElementById("OutputDiv");
    outputDiv.classList.remove("visible");
    outputDiv.textContent = "⏳ Generating your meal suggestion... ⏳";

    const prompt = `Help me make a ${portionValue} portion meal that has a ${flavorValue} flavor, costs max ${budgetValue} danish crowns, and contains only ${calorieGoalValue} kcal.`;

    const output = await mistralChat(prompt);

    outputDiv.textContent = output;
    outputDiv.classList.add("visible");
});


// Wait for the AI result

// Hent input fra HTML
// put input fra HTML ind i mistralChat prompt

// få fat i hvad brugeren har skrevet
// fodre det til ai