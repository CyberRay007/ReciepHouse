const chatInput = document.getElementById("chatInput");
const messages = document.getElementById("messages");
const chatToggle = document.getElementById("chatToggle");
const chatBox = document.querySelector(".chat");
const chatClose = document.getElementById("chatClose");

let chatOpened = false;

// Welcome message with instructions
const welcomeMessage = `<strong>Welcome to RecipeBot! 👋</strong><br><br>I'm here to help you explore Nigerian recipes. Here's what I can do:<br><br><strong>🍲 Find Recipes:</strong> Ask for any recipe by name (e.g., "Jollof Rice")<br><br><strong>📝 Get Instructions:</strong> Ask "How to make Jollof Rice?" or "Steps for Egusi Soup"<br><br><strong>🥘 View Ingredients:</strong> Ask "Ingredients for Moi-Moi?" or "What do I need for Suya?"<br><br><strong>💪 Nutritional Info:</strong> Ask about health benefits or healthy recipes<br><br><strong>🌍 Regional Searches:</strong> Ask about recipes from West, East, North, or South regions<br><br><strong>📊 Filter by Calories:</strong> Ask for high-protein or low-calorie dishes<br><br><strong>Examples:</strong><br>• "How to make Jollof Rice?"<br>• "Ingredients for Egusi Soup"<br>• "What are the steps for Pounded Yam?"<br>• "Show me high protein recipes"<br>• "Healthy Nigerian dishes"<br><br>Let's start cooking! Ask me anything 👨‍🍳`;

// Single toggle chatbot visibility function
function toggleChatBot() {
  const isExpanded = chatBox.classList.contains("expanded");
  
  if (!isExpanded) {
    // Opening the chat
    chatBox.classList.add("expanded");
    document.body.classList.add("chat-open");
    
    // Show welcome message on first open
    if (!chatOpened) {
      messages.innerHTML = `<p><strong>RecipeBot:</strong> ${welcomeMessage}</p>`;
      chatOpened = true;
    }
    
    // Focus on input when chat opens
    setTimeout(() => {
      chatInput.focus();
    }, 300);
  } else {
    // Closing the chat
    chatBox.classList.remove("expanded");
    document.body.classList.remove("chat-open");
  }
}

// Single click event listener for toggle
chatToggle.addEventListener("click", function(e) {
  e.stopPropagation();
  toggleChatBot();
});

// Close chatbot button
chatClose.addEventListener("click", function(e) {
  e.stopPropagation();
  chatBox.classList.remove("expanded");
  document.body.classList.remove("chat-open");
});

// Close chat when clicking outside on mobile
document.addEventListener("click", function(event) {
  if (!chatBox.contains(event.target) && chatBox.classList.contains("expanded")) {
    // Check if on mobile/tablet
    if (window.innerWidth <= 768) {
      chatBox.classList.remove("expanded");
      document.body.classList.remove("chat-open");
    }
  }
});

// Handle escape key to close
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" && chatBox.classList.contains("expanded")) {
    chatBox.classList.remove("expanded");
    document.body.classList.remove("chat-open");
  }
});

const botResponses = {
  'hello': 'Hi there! Welcome to RecipeHouse! 👋 How can I help you discover Nigerian dishes today?',
  'help': 'I can help you with:\n• Recipe ingredients & steps\n• Finding recipes by name or region\n• Nutritional information\n• Cooking suggestions\n• Nigerian food facts',
  'hotter': 'Nigerian food is known for being spicy! Try Suya for a fiery experience, or tone it down with Jollof Rice.',
  'region': 'We have recipes from West, East, North, and South Nigeria. Each region has its unique flavors!',
  'protein': 'High-protein Nigerian dishes include Egusi Soup, Suya, Pepper Soup, and Moi-Moi!',
  'vegetarian': 'Try Moi-Moi, Okra Soup, or Pounded Yam with vegetable-based sauces!',
  'healthy': 'For healthy options, check out Ofe Nsala, Pepper Soup, or our lower-calorie dishes!',
  'recipe': 'Browse our collection on the home page! You can filter by region or sort by calories.',
  'calorie': 'Our recipes range from 220 to 420 calories. What type are you interested in?',
};

chatInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter" && chatInput.value.trim()) {
    const text = chatInput.value.trim();
    
    // Add user message
    messages.innerHTML += `<p><strong>You:</strong> ${text}</p>`;
    
    const lowerText = text.toLowerCase();
    let botReply;
    
    // Find matching recipe
    const found = recipes.find(r =>
      lowerText.includes(r.name.toLowerCase())
    );

    if (found) {
      // Check if user is asking for steps/ingredients
      if (lowerText.includes('step') || lowerText.includes('how to make') || lowerText.includes('prepare') || lowerText.includes('cook')) {
        botReply = `<strong>${found.name} - Steps to Prepare:</strong><br>`;
        found.steps.forEach((step, index) => {
          botReply += `${index + 1}. ${step}<br>`;
        });
      } else if (lowerText.includes('ingredient')) {
        botReply = `<strong>${found.name} - Ingredients:</strong><br>`;
        found.ingredients.forEach((ing) => {
          botReply += `• ${ing}<br>`;
        });
      } else {
        // General recipe info
        botReply = `<strong>${found.name}</strong><br>Region: ${found.region} | Calories: ${found.cal}<br>${found.description}<br><strong>Nutrition:</strong> ${found.nutrition}<br><br>Ask me about the ingredients or steps to make it!`;
      }
    } else {
      // Check for keyword matches
      let matched = false;
      
      for (const [key, response] of Object.entries(botResponses)) {
        if (lowerText.includes(key)) {
          botReply = response;
          matched = true;
          break;
        }
      }
      
      if (!matched) {
        botReply = 'I can help with Nigerian recipes! Try asking about:<br>• Any recipe name (Jollof Rice, Egusi Soup, Suya, etc.)<br>• Steps to make a dish<br>• Ingredients needed<br>• Health & nutrition info';
      }
    }
    
    // Add bot response
    messages.innerHTML += `<p><strong>RecipeBot:</strong> ${botReply}</p>`;
    
    // Auto scroll to bottom
    messages.scrollTop = messages.scrollHeight;
    
    chatInput.value = "";
  }
});