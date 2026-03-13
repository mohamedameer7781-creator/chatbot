document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');
    const clearChatBtn = document.getElementById('clear-chat');

    // Simple rule-based responses
    const botResponses = [
        { keywords: ['hi', 'hello', 'hey', 'greetings'], response: "Hello there! How can I help you today?" },
        { keywords: ['how are you', 'how do you do'], response: "I'm just a computer program, but I'm doing great! How are you?" },
        { keywords: ['name', 'who are you'], response: "My name is Nova. I'm a simple interactive chatbot built with HTML, CSS, and JS!" },
        { keywords: ['joke', 'funny', 'laugh'], response: "Why do programmers prefer dark mode? Because light attracts bugs!" },
        { keywords: ['weather'], response: "I don't have access to live data, but I hope it's nice where you are!" },
        { keywords: ['time', 'date'], response: `The current date and time is ${new Date().toLocaleString()}.` },
        { keywords: ['database', 'data'], response: "I don't use a database! I'm completely lightweight and run entirely in your browser." },
        { keywords: ['help', 'support'], response: "I can answer simple questions, tell jokes, or tell you the time. Just ask!" },
        { keywords: ['bye', 'goodbye', 'see ya'], response: "Goodbye! Have a great day ahead!" },
        { keywords: ['thank you', 'thanks'], response: "You're very welcome!" }
    ];

    // Default response if no keywords match
    const defaultResponses = [
        "I'm not exactly sure how to respond to that.",
        "That's interesting! Tell me more.",
        "I'm still learning and don't know the answer to that yet.",
        "Could you rephrase that? I didn't quite catch it."
    ];

    // Load chat history
    loadChatHistory();

    // Event listener for form submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = userInput.value.trim();
        if (message) {
            handleUserMessage(message);
        }
    });

    // Event listener for clear chat button
    clearChatBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to clear the chat history?")) {
            localStorage.removeItem('chatHistory');
            // Keep only the welcome message
            const welcomeMsg = chatMessages.firstElementChild;
            chatMessages.innerHTML = '';
            chatMessages.appendChild(welcomeMsg);
        }
    });

    // Handle incoming user message
    function handleUserMessage(message) {
        // Add user message to UI
        addMessageToUI(message, 'user');
        saveMessageToHistory(message, 'user');
        
        // Clear input
        userInput.value = '';
        
        // Show typing indicator
        showTypingIndicator();

        // Simulate thinking time before answering
        setTimeout(() => {
            removeTypingIndicator();
            const response = generateBotResponse(message);
            addMessageToUI(response, 'bot');
            saveMessageToHistory(response, 'bot');
        }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
    }

    // Generate response based on user input
    function generateBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const rule of botResponses) {
            if (rule.keywords.some(keyword => lowerMessage.includes(keyword))) {
                return rule.response;
            }
        }
        
        // Random default response
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // Add message element to the chat UI
    function addMessageToUI(text, sender, time = new Date()) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        
        const formattedTime = (typeof time === 'string') ? time : formatTime(time);
        
        msgDiv.innerHTML = `
            <div class="message-content">
                <p>${escapeHTML(text)}</p>
            </div>
            <span class="message-time">${formattedTime}</span>
        `;
        
        chatMessages.appendChild(msgDiv);
        scrollToBottom();
    }

    // Typing indicator functions
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatMessages.appendChild(typingDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    // Utility functions
    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Local Storage features for history persistence
    function saveMessageToHistory(text, sender) {
        const history = getChatHistory();
        history.push({ text, sender, time: formatTime(new Date()) });
        
        // Keep only last 50 messages to prevent storage bloat
        if (history.length > 50) history.shift();
        
        localStorage.setItem('chatHistory', JSON.stringify(history));
    }

    function getChatHistory() {
        const history = localStorage.getItem('chatHistory');
        return history ? JSON.parse(history) : [];
    }

    function loadChatHistory() {
        const history = getChatHistory();
        if (history.length > 0) {
            history.forEach(msg => {
                addMessageToUI(msg.text, msg.sender, msg.time);
            });
        }
    }
});
