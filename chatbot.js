// Get chatbot elements
const chatbot = document.getElementById('chatbot');
const conversation = document.getElementById('conversation');
const inputForm = document.getElementById('input-form');
const inputField = document.getElementById('input-field');

// Add event listener to input form
inputForm.addEventListener('submit', function(event) {
  // Prevent form submission
  event.preventDefault();

  // Get user input
  const input = inputField.value.trim();

  // Clear input field
  inputField.value = '';
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: "2-digit" });

  // Add user input to conversation
  let message = document.createElement('div');
  message.classList.add('chatbot-message', 'user-message');
  message.innerHTML = `<p class="chatbot-text" sentTime="${currentTime}">${input}</p>`;
  conversation.appendChild(message);

  // Generate chatbot response
  const response = generateResponse(input.toLowerCase());

  // Add chatbot response to conversation
  message = document.createElement('div');
  message.classList.add('chatbot-message','chatbot');
  message.innerHTML = `<p class="chatbot-text" sentTime="${currentTime}">${response}</p>`;
  conversation.appendChild(message);
  message.scrollIntoView({behavior: "smooth"});
});

// Generate chatbot response function
function generateResponse(input) {
  // Predefined responses
  const predefinedResponses = {
    "hi": "Hello! 👋 How can I assist you today?",
    "hello": "Hi there! 😊 What can I do for you?",
    "hey": "Hey! Need help with something?",
    "how are you": "I'm just a bunch of code, but I'm doing great! 😄 How about you?",
    "what is your name": "I'm your friendly chatbot! 🤖",
    "who are you": "I'm a virtual assistant created to help you. Ask me anything!",
    "thank you": "You're welcome! 😊",
    "thanks": "Anytime! 👍",
    "bye": "Goodbye! 👋 Have a great day!",
    "what can you do": "I can answer basic questions, chat with you, and make your day better! 🎉",
   "what is the time": `The current time is ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: "2-digit" })}.`,
  "what is the date": `Today's date is ${new Date().toLocaleDateString()}.`,
  "who created you": "I was created by a Anusha and Varsha using HTML, CSS, and JavaScript!",
  "tell me a joke": "Why did the computer show up at work late? It had a hard drive! 😄",
  "how old are you": "I'm as old as the code that runs me!",
  "where are you from": "I'm from the digital world, living in your browser.",
  "help": "Sure! You can ask me about the time, date, or just have a chat.",
  "what is javascript": "JavaScript is a programming language used to make web pages interactive.",
  "open google": "I'm not allowed to open other websites, but you can visit https://www.google.com.",
  "who is your owner": "I belong to the user who is chatting with me right now!",
  "good morning": "Good morning! Hope you have a wonderful day! ☀️",
  "good night": "Good night! Sleep well and sweet dreams! 🌙",
  "how's the weather": "I'm not connected to the internet, so I can't check the weather. But I hope it's nice where you are!"
};



  // Clean up input to match keys
  const cleanedInput = input.trim().toLowerCase();

  // Check for exact match
  if (predefinedResponses[cleanedInput]) {
    return predefinedResponses[cleanedInput];
  }

  // Fallback random response
  const fallbackResponses = [
    "I'm here to assist you with any questions or concerns you may have. 📩",
    "Could you please clarify your question a bit more? 🤔",
    "Sorry, I didn't quite get that. Can you rephrase it? 😅",
    "Hmm... I'm still learning! Ask me something else? 📚",
    "Interesting! Can you tell me more about it? 💬"
  ];

  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
}

// Tab switch alert
window.onblur = function () { 
  alert('Trying to switch tabs, eh? Stay focused! 😉');
};
