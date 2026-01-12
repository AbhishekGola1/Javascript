const zodiacSigns = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"    
];

const compliments = [
    "You have a great sense of humor!",
    "Your creativity is contagious.",
    "You are a natural leader.",
    "Your intuition is very strong.",
    "You are very determined.",
    "You have a kind heart.",
    "You are very loyal.",
    "You are a good friend.",
    "You are very intelligent.",
    "You are very hardworking."
];

const victimCardCompliments = [
    "You have a unique perspective on life.",
    "Your resilience is admirable.",
    "You bring out the best in others.",
    "You have a great sense of adventure.",
    "Your optimism is infectious."  
];

const recommendations = [ 
    "Try a new hobby this week.",
    "Take a walk in nature to clear your mind.", 
    "Read a book that challenges your thinking.",
    "Spend time with loved ones.",
    "Practice mindfulness or meditation.",
    "Set a new personal goal.",
    "Explore a new place in your city.",
    "Cook a new recipe.",
    "Volunteer for a cause you care about.",
    "Take time to relax and unwind."
];

const pridections = [
    "This month will bring new opportunities.",
    "You will find success in your career.",
    "A surprise is waiting for you around the corner.",
    "You will make a meaningful connection with someone new.",
    "Your hard work will soon pay off.",
    "You will discover a hidden talent.",
    "You will find balance in your life.",
    "A positive change is on the horizon.",
    "You will overcome a challenge with ease.",
    "Happiness will come from unexpected places."
];


const form = document.getElementById('astroForm');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.querySelector('#name').value;
    const surname = document.querySelector('#surname').value;
    const day = parseInt(document.querySelector('#day').value);
    const month = parseInt(document.querySelector('#month').value);
    const year = parseInt(document.querySelector('#year').value);

    const text = `hi ${name} ${surname}, your zodiac sign is ... ${zodiacSigns[month-1]}.
                  ${compliments[day-1]}. ${victimCardCompliments[year%20]}, ${recommendations[(day*month)%30]}.
                  ${pridections[(name.length * surname.length) % 20]}`;

    document.querySelector('#result').textContent = text;
});
