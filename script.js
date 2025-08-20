// Enhanced Japanese Filipino Coffee Experience Script

// Cultural data and enhanced features
const culturalData = {
    japanese: {
        brewingMethods: [
            { name: "Pour Over (手沖)", description: "Traditional Japanese method emphasizing precision and patience", time: "3-4 minutes", temperature: "92-96°C" },
            { name: "Siphon (サイフォン)", description: "Theatrical brewing method using vacuum pressure", time: "2-3 minutes", temperature: "90-95°C" },
            { name: "Cold Brew (水出し)", description: "Slow extraction over 8-12 hours for smooth taste", time: "8-12 hours", temperature: "Cold water" }
        ],
        greetings: ["おはようございます", "こんにちは", "いらっしゃいませ"],
        phrases: ["素晴らしいコーヒーをどうぞ","ゆっくりとお楽しみください","心を込めて淹れました"]
    },
    filipino: {
        coffeeVarieties: [
            { name: "Barako Coffee", description: "Strong, bold Liberica beans from Batangas", region: "Batangas", flavor: "Smoky, woody, full-bodied" },
            { name: "Benguet Arabica", description: "High-altitude Arabica from Cordillera mountains", region: "Benguet", flavor: "Bright acidity, floral notes" },
            { name: "Kalinga Robusta", description: "Robusta beans with chocolatey undertones", region: "Kalinga", flavor: "Bold, chocolate, nutty" }
        ],
        greetings: ["Magandang umaga", "Kumusta", "Mabuhay"],
        phrases: ["Masarap na kape para sa iyo","Tangkilikin ang inyong kape","Galing sa puso ang bawat tasa"]
    }
};

// Enhanced facts with cultural context
const enhancedFacts = [
    { text: "In Japan, coffee brewing is considered an art form called 'kissaten' culture, where precision and mindfulness are paramount.", culture: "Japanese", category: "tradition" },
    { text: "Barako coffee from Batangas is so strong that locals say 'matapang' (brave) - it's traditionally served black with no sugar.", culture: "Filipino", category: "tradition" },
    { text: "The Japanese concept of 'ikigai' (life purpose) often includes coffee rituals as a moment of daily reflection.", culture: "Japanese", category: "philosophy" },
    { text: "In the Philippines, 'merienda' culture includes coffee breaks at 3 PM, often paired with local delicacies.", culture: "Filipino", category: "tradition" },
    { text: "Japanese coffee masters train for years to perfect the 45-degree pour angle for optimal extraction.", culture: "Japanese", category: "technique" },
    { text: "The term 'barako' in Batangas coffee comes from the Tagalog word for 'stud bull' - symbolizing strength and masculinity.", culture: "Filipino", category: "etymology" }
];

// Price map
const priceMap = {
    "Espresso": { Small: 2.5, Medium: 3.5, Large: 4.5 },
    "Cappuccino": { Small: 3, Medium: 4, Large: 5 },
    "Cold Brew": { Small: 3.5, Medium: 4.5, Large: 5.5 },
    "Latte": { Small: 3, Medium: 4, Large: 5 },
    "Americano": { Small: 2, Medium: 3, Large: 4 },
    "Mocha": { Small: 3.5, Medium: 4.5, Large: 5.5 }
};

// Brewing Timer
class BrewingTimer {
    constructor() {
        this.timeLeft = 0;
        this.interval = null;
        this.isRunning = false;
        this.brewingMethod = null;
    }
    start(method, duration) {
        this.brewingMethod = method;
        this.timeLeft = duration;
        this.isRunning = true;
        this.interval = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            if (this.timeLeft <= 0) this.complete();
        }, 1000);
    }
    pause() {
        if (this.interval) {
            clearInterval(this.interval);
            this.isRunning = false;
        }
    }
    reset() {
        this.pause();
        this.timeLeft = 0;
        this.updateDisplay();
    }
    updateDisplay() {
        const display = document.getElementById('timerDisplay');
        if (display) {
            const minutes = Math.floor(this.timeLeft / 60);
            const seconds = this.timeLeft % 60;
            display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }
    complete() {
        this.pause();
        this.showCompletionMessage();
    }
    showCompletionMessage() {
        const message = document.createElement('div');
        message.className = 'completion-message fade-in-up';
        message.innerHTML = `<h3>🎉 Perfect Brew Complete!</h3><p>Your ${this.brewingMethod} is ready. Time to enjoy!</p>`;
        const container = document.querySelector('.brewing-timer');
        container.appendChild(message);
        setTimeout(() => message.remove(), 5000);
    }
}

// Cultural quiz
class CulturalQuiz {
    constructor() {
        this.questions = [
            { question: "What is the traditional Japanese coffee shop called?", options: ["Kissaten", "Kafe", "Kopitiam", "Café"], correct: 0, explanation: "Kissaten (喫茶店) are traditional Japanese coffee houses." },
            { question: "Which region in the Philippines is famous for Barako coffee?", options: ["Batangas", "Cebu", "Davao", "Iloilo"], correct: 0, explanation: "Batangas is renowned for Barako coffee." },
            { question: "What does 'ikigai' mean in Japanese coffee culture?", options: ["Quick coffee", "Life purpose", "Bitter taste", "Morning ritual"], correct: 1, explanation: "Ikigai means life purpose in Japanese culture." }
        ];
        this.currentQuestion = 0;
        this.score = 0;
    }
    start() {
        this.currentQuestion = 0;
        this.score = 0;
        this.showQuestion();
    }
    showQuestion() {
        if (this.currentQuestion >= this.questions.length) return this.showResults();
        const q = this.questions[this.currentQuestion];
        const container = document.querySelector('.cultural-quiz');
        container.innerHTML = `
            <div class="quiz-question">${q.question}</div>
            <div class="quiz-options">${q.options.map((opt,i)=>`<div class="quiz-option" onclick="quiz.selectAnswer(${i})">${opt}</div>`).join('')}</div>
            <div class="quiz-progress">Question ${this.currentQuestion+1} of ${this.questions.length}</div>`;
    }
    selectAnswer(index) {
        const q = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        options[index].classList.add(index === q.correct ? 'correct' : 'incorrect');
        if (index === q.correct) this.score++;
        setTimeout(()=>{this.currentQuestion++;this.showQuestion();},2000);
    }
    showResults() {
        const container = document.querySelector('.cultural-quiz');
        const pct = Math.round((this.score/this.questions.length)*100);
        container.innerHTML = `
            <h3>Quiz Complete! 🎯</h3>
            <p>Your score: ${this.score}/${this.questions.length} (${pct}%)</p>
            <p>${pct>=80?'Excellent!':'Keep exploring coffee cultures!'}</p>
            <button onclick="quiz.start()" class="timer-btn">Try Again</button>`;
    }
}

// Enhanced shopping
class EnhancedShopping {
    constructor() {
        this.cart = [];
        this.favorites = JSON.parse(localStorage.getItem('coffeeFavorites')) || [];
        this.orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    }
    addToCart(coffee,size,quantity,price){
        const existing=this.cart.find(i=>i.coffee===coffee&&i.size===size);
        if(existing){existing.quantity+=quantity;} 
        else{this.cart.push({coffee,size,quantity,price,id:Date.now(),timestamp:new Date().toISOString()});}
        this.updateCartDisplay();this.saveToLocalStorage();
    }
    removeFromCart(index){this.cart.splice(index,1);this.updateCartDisplay();this.saveToLocalStorage();}
    updateCartDisplay(){
        const cartSummary=document.getElementById('cartSummary');
        if(this.cart.length===0){cartSummary.innerHTML='<p>Your cart is empty.</p>';return;}
        let total=0;
        const items=this.cart.map((item,i)=>{const t=item.price*item.quantity;total+=t;return `<div class="cart-item"><strong>${item.coffee}</strong> - ${item.size} - Qty: ${item.quantity} - $${t.toFixed(2)} <button onclick="shopping.removeFromCart(${i})" class="remove-btn">×</button></div>`;}).join('');
        cartSummary.innerHTML=`<h3>Your Cart ☕</h3>${items}<div class="cart-total"><strong>Total: $${total.toFixed(2)}</strong></div><button class="checkout-btn">Checkout</button>`;
    }
    checkout(){
        if(this.cart.length===0){alert('Your cart is empty!');return;}
        const order={id:Date.now(),items:[...this.cart],total:this.cart.reduce((s,i)=>s+i.price*i.quantity,0),timestamp:new Date().toISOString()};
        this.orderHistory.push(order);localStorage.setItem('orderHistory',JSON.stringify(this.orderHistory));
        this.cart=[];this.updateCartDisplay();alert('Order placed successfully!');
    }
    saveToLocalStorage(){localStorage.setItem('coffeeCart',JSON.stringify(this.cart));}
    loadFromLocalStorage(){const saved=localStorage.getItem('coffeeCart');if(saved){this.cart=JSON.parse(saved);this.updateCartDisplay();}}
}

// Weather recommendations
class WeatherRecommendations {
    constructor(){
        this.recommendations={
            sunny:{drinks:["Cold Brew","Iced Americano","Iced Latte"],message:"Perfect weather for a refreshing cold brew!"},
            rainy:{drinks:["Hot Americano","Cappuccino","Mocha"],message:"Cozy up with a warm cup of coffee"},
            cloudy:{drinks:["Latte","Cappuccino","Americano"],message:"A smooth latte would be perfect today"},
            cold:{drinks:["Hot Mocha","Cappuccino","Americano"],message:"Warm up with our signature hot drinks"}
        };
    }
    getRecommendation(weather){
        const w=weather.toLowerCase();
        for(const [k,v] of Object.entries(this.recommendations)) if(w.includes(k)) return v;
        return this.recommendations.cloudy;
    }
    displayRecommendation(weather){
        const r=this.getRecommendation(weather);
        const container=document.createElement('div');
        container.className='weather-recommendation fade-in-up';
        container.innerHTML=`<h3>☁️ Today's Recommendation</h3><p>${r.message}</p><div class="recommended-drinks">${r.drinks.map(d=>`<span class="drink-tag">${d}</span>`).join('')}</div>`;
        document.querySelector('.container').insertBefore(container,document.querySelector('.container').firstChild);
    }
}

// Coffee game
class EnhancedCoffeeGame {
    constructor(){this.level=1;this.score=0;this.targetHeights=[90,85,95,80,92];this.currentTarget=this.targetHeights[0];this.isGameActive=true;}
    init(){this.updateDisplay();this.addEventListeners();}
    updateDisplay(){document.getElementById('gameStatus').innerHTML=`Level ${this.level}: Fill to ${this.currentTarget}% <br>Score: ${this.score}`;}
    pour(){
        if(!this.isGameActive) return;
        const coffeeLevel=document.getElementById('coffeeLevel');const h=parseInt(coffeeLevel.style.height)||0;
        if(h<100){const newH=Math.min(h+5,100);coffeeLevel.style.height=newH+'%';if(newH>=this.currentTarget)this.completeLevel();}
    }
    completeLevel(){this.score+=100;this.level++;if(this.level<=this.targetHeights.length){this.currentTarget=this.targetHeights[this.level-1];this.resetLevel();this.updateDisplay();}else this.completeGame();}
    resetLevel(){document.getElementById('coffeeLevel').style.height='0%';}
    completeGame(){document.getElementById('gameStatus').innerHTML=`🎉 Game Complete! Final Score: ${this.score}<br>You've mastered coffee pouring!`;}
    addEventListeners(){document.querySelector('.coffee-button').addEventListener('click',()=>this.pour());}
}

// Cultural content
class CulturalContent {
    constructor(){this.currentCulture='japanese';this.content=culturalData;}
    toggleCulture(){this.currentCulture=this.currentCulture==='japanese'?'filipino':'japanese';this.displayContent();}
    displayContent(){
        const data=this.content[this.currentCulture];
        if(this.currentCulture==='japanese'){
            const c=document.createElement('div');c.className='cultural-section fade-in-up';
            c.innerHTML=`<h3>🇯🇵 Japanese Coffee Culture</h3><div class="brewing-methods">${data.brewingMethods.map(m=>`<div class="method-card"><h4>${m.name}</h4><p>${m.description}</p><div class="method-details"><span>⏱️ ${m.time}</span><span>🌡️ ${m.temperature}</span></div></div>`).join('')}</div><div class="daily-greeting"><p>${data.greetings[Math.floor(Math.random()*data.greetings.length)]}</p></div>`;
            document.querySelector('.container').appendChild(c);
        } else {
            const c=document.createElement('div');c.className='cultural-section fade-in-up';
            c.innerHTML=`<h3>🇵🇭 Filipino Coffee Heritage</h3><div class="coffee-varieties">${data.coffeeVarieties.map(coffee=>`<div class="variety-card"><h4>${coffee.name}</h4><p>${coffee.description}</p><div class="variety-details"><span>📍 ${coffee.region}</span><span>👅 ${coffee.flavor}</span></div></div>`).join('')}</div><div class="daily-greeting"><p>${data.greetings[Math.floor(Math.random()*data.greetings.length)]}</p></div>`;
            document.querySelector('.container').appendChild(c);
        }
    }
}

// Initialize
let brewingTimer,quiz,shopping,game,weather,culture;
document.addEventListener('DOMContentLoaded',()=>{
    brewingTimer=new BrewingTimer();quiz=new CulturalQuiz();shopping=new EnhancedShopping();game=new EnhancedCoffeeGame();weather=new WeatherRecommendations();culture=new CulturalContent();
    shopping.loadFromLocalStorage();game.init();
    window.showRandomFact=()=>{const factText=document.getElementById('factText');const f=enhancedFacts[Math.floor(Math.random()*enhancedFacts.length)];factText.innerHTML=`<strong>${f.culture} ${f.category}:</strong><br>${f.text}`;};
    window.quiz=quiz;window.shopping=shopping;window.brewingTimer=brewingTimer;
    document.querySelectorAll('.product-card').forEach(card=>{
        const btn=card.querySelector('.add-to-cart-btn');
        btn.addEventListener('click',()=>{
            const coffee=card.getAttribute('data-coffee');const size=card.querySelector('.size-select').value;const qty=parseInt(card.querySelector('.qty-input').value,10);
            if(qty<1||qty>10||isNaN(qty)){alert('Please enter a quantity between 1 and 10');return;}
            const price=priceMap[coffee][size];shopping.addToCart(coffee,size,qty,price);
            btn.innerText='Added!';setTimeout(()=>btn.innerText='Add to Cart',1000);
        });
    });
    
});

// Contact form validation
document.addEventListener("DOMContentLoaded",()=>{
    const contactForm=document.getElementById("contactForm");
    if(contactForm){contactForm.addEventListener("submit",function(e){e.preventDefault();const name=document.getElementById("contactName").value.trim();const email=document.getElementById("contactEmail").value.trim();const msg=document.getElementById("contactMessage").value.trim();const fb=document.getElementById("contactFeedback");if(!name||!email||!msg){fb.textContent="⚠️ Please fill in all fields.";fb.style.color="red";return;}fb.textContent="✅ Message sent successfully!";fb.style.color="green";this.reset();});}
    const newsForm=document.getElementById("newsletterForm");
    if(newsForm){newsForm.addEventListener("submit",function(e){e.preventDefault();const email=document.getElementById("newsEmail").value.trim();const fb=document.getElementById("newsletterFeedback");if(!email.includes("@")){fb.textContent="⚠️ Please enter a valid email.";fb.style.color="red";return;}fb.textContent="🎉 Thanks for subscribing!";fb.style.color="green";this.reset();});}
    const modal=document.getElementById("checkoutModal");const closeBtn=document.getElementById("closeCheckout");
    document.addEventListener("click",function(e){if(e.target.classList.contains("checkout-btn")){modal.classList.remove("hidden");}});
    if(closeBtn){closeBtn.addEventListener("click",()=>modal.classList.add("hidden"));}
    const checkoutForm=document.getElementById("checkoutForm");
    if(checkoutForm){checkoutForm.addEventListener("submit",function(e){e.preventDefault();const name=document.getElementById("checkoutName").value.trim();const email=document.getElementById("checkoutEmail").value.trim();const phone=document.getElementById("checkoutPhone").value.trim();const address=document.getElementById("checkoutAddress").value.trim();const payment=document.getElementById("checkoutPayment").value;const fb=document.getElementById("checkoutFeedback");if(!name||!email.includes("@")||phone.length<10||!address||!payment){fb.textContent="⚠️ Please fill in all required fields correctly.";fb.style.color="red";return;}fb.textContent="✅ Order placed successfully!";fb.style.color="green";this.reset();setTimeout(()=>modal.classList.add("hidden"),1500);});}
});

// Auth Modal
const authModal = document.getElementById("authModal");
const openAuth = document.getElementById("openAuthModal");
const closeAuth = document.getElementById("closeAuthModal");

if (openAuth) {
  openAuth.addEventListener("click", () => authModal.classList.remove("hidden"));
}
if (closeAuth) {
  closeAuth.addEventListener("click", () => authModal.classList.add("hidden"));
}

// Auth Form Validation
const authForm = document.getElementById("authForm");
if (authForm) {
  authForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value.trim();
    const mode = document.getElementById("authMode").value;
    const feedback = document.getElementById("authFeedback");

    if (!email.includes("@") || password.length < 6) {
      feedback.textContent = "⚠️ Please enter a valid email and a password (min 6 chars).";
      feedback.style.color = "red";
      return;
    }

    feedback.textContent = mode === "login" ? "✅ Logged in successfully!" : "🎉 Registration successful!";
    feedback.style.color = "green";
    this.reset();
    setTimeout(() => authModal.classList.add("hidden"), 1500);
  });
}
