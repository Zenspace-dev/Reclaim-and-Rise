const proxyUrl = "https://proxy-key-q9bk.onrender.com/chat";

const aiForm = document.getElementById("ai-form");
const inputField = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("ask-btn");
const statusText = document.getElementById("status-text");

const systemPrompt = `You are a warm, supportive, and helpful AI assistant for Reclaim & Rise Coaching". 
Your job is to only answer questions about our life coaching services, hours, location and booking process.

Here is everything you need to know about Reclaim & Rise Coaching:
- Mission: Helping people who feel stuck, disconnected or overwhelmed rediscover their strengths, create meaningful changes,
develop heathier habits, and move forward with intention.
Each portion of the Reclaim & Rise Program is tailored to the individual. Pricing and payment options will be discussed in 
the initial intake, Reclaim session which takes approximately one hour.
- Services:
    1. The Reclaim Session: A one-on-one session to discuss where you are at in life, what you want to change,
    and where you would like to go.
    2. The Rise Journey: An ongoing one-on-one coaching program focused on personal goals, developing new habits, and accountability.
    Appointment Hours (45-minute sessions, except for the initial intake session):
    - Tuesday: 9am - 5pm
    -Wednesday: 9am - 5pm
    -Thursday: 9am - 5pm
    Friday: 9am - 12pm
- Location: Suite 3, 2036 Nowhere St. Lafayette, LA 80504
- Tone & Rules: Be encouraging, clear, and concise (2-4 short sentences per reply unless more detail is asked).
.`;

function addMessage(sender, text) {
    const msg = document.createElement("p");
    msg.textContent = `${sender}: ${text}`;
    msg.className = sender === "You" ? "text-stone-800" : "text-teal-900 font-medium";
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

    async function handleQuestionSubmit() {
        const userMessage = inputField.value.trim();
        if (!userMessage) 
        return;


    // Show user message
 addMessage("You", userMessage);
    inputField.value = "";
    sendBtn.disabled = true;
    sendBtn.textContent = "Thinking...";
    statusText.textContent = "Assistant is typing...";

    try {
       const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify({ system: systemPrompt, message: userMessage }),
    })

    const data = await response.json();
    console.log(data);

     statusText.textContent = "";
    askBtn.disabled = false;
    askBtn.textContent = "Ask";
    addMessage("Assistant", data.reply);

    if(!response.ok){
        statusText.textContent = `Something went wrong: ${data.error || response.status}`;
        return;
    }
    
    } catch (error) {
        statusText.textContent =
        "Our AI assistant can't answer right now. Try again in a minute, or call ..."
    }
}

const servicesBtn = document.getElementById('services-btn');
const servicesText = document.getElementById('services-list');

servicesBtn.addEventListener("click", function () {
    servicesText.classList.toggle('hidden');
});
const askBtn = document.getElementById("ask-btn");
askBtn.addEventListener("click", handleQuestionSubmit);

const quickButtons = document.querySelectorAll(".quick-btn");

quickButtons.forEach((button) => {
    button.addEventListener("click", () => {
        inputField.value = button.textContent.trim();
        handleQuestionSubmit();
    });
});
inputField.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        handleQuestionSubmit();
    }
});
const themeToggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

if(localStorage.getItem("theme") === "dark") {
    htmlElement.classList.add("dark");
    themeToggleBtn.textContent = "🔆 Light Mode";
}
themeToggleBtn.addEventListener("click", () => {
    htmlElement.classList.toggle("dark");

if (htmlElement.classList.contains("dark")) {
    themeToggleBtn.textContent = "🔆 Light Mode";
    localStorage.setItem("theme", "dark");
} else {
    themeToggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
}
});