// Global variables
let vocabulary = [];
let currentMode = '';
let wordsQueue = [];
let currentWord = null;
let correctAnswer = '';
let repetitions = 3;
let previousUniqueCount = 0;

// Default vocabulary data
const defaultVocab = `index;word;type;meaning;usage
1;repercussion;noun;the effect that an action, event, or decision has on something, especially a bad effect;Departure of Oscar Bobb is an obvious <>, the consequence of the arrival of Semenyo.
2;brim;verb;to be completely full of something, especially a liquid;the cup <> with milk/He <> with the full of talent.
3;leap;noun;a big change, increase, or improvement (sudden);What convince you to make a <> at that time?
4;charisma;noun;a special quality that some people have naturally that makes them able to influence other people and attract their attention and admiration;Jack Ma just had <> that allow me to invest.
5;on the cusp of;phrase;the dividing line between two very different things;Vietnam, at that time, are on the <> of entering into WTO.
6;cubicle;noun;a small space with walls or curtains around it, that is separate from the rest of a room and where you can be private when taking clothes off, etc.;The man from next <> disappear, he's my colleague.
7;incumbent;noun;the person who has or had a particular official position;How Alibaba innovate from that <> position?
8;constituency;noun;a group of people who support, or are likely to support, a particular person, product, suggestion, etc;There is a large < in favour of income-tax reductions.
9;collectively;adv;as a group;We <> as a new management team made decision
10;supremacy;noun;the position of being the best;Whoever run faster or develops faster for military use,will have <>.
11;proliferate;verb;to increase a lot and suddenly in number;Let AI <> around the world.
12;stewardship;noun;someone's stewardship of something is the way in which they control or take care of it;The club has been fantastically successful under his <>
13;suppress;verb;to end something by force, keep something hidden by force;The ideas are being <> inside.
14;ascendant;noun;This comes from the word ascend (to go up). In this context, it describes someone who has a "rising" or dominant influence.;The young senator is completely <> within the party.
15;conscious effort;collocation;If you make a <> to do something, you try to do it in a determined and intentional way;There's been a <> to bring in young Brazilian
16;trailblazer;noun;the first person to do something or go somewhere, who shows that it is also possible for other people;Ronaldo is the <> to Saudi Arabia
17;fatigue;noun;extreme tiredness;I can see how she was suffering from <>.
18;denigrate;verb;to say that someone or something is not good or important;You shouldn't <> people just because they have different beliefs from you.
19;revere;verb;to very much respect and admire someone or something;Nelson Mandela is <> for his brave fight against apartheid.
20;appreciate;verb;to increase in value;The value of our house has <> by 50 percent in the last two years.
21;constellation;noun;a group of stars in the sky that appear to form a pattern and that have a name;At our annual ceremony we had a whole <> of movie stars and directors.
22;stratify;verb; To arrange or classify into layers (strata) or hierarchical groups. It is a specific type of separation that implies a systematic, often vertical or categorical, organization.
23;astound;verb;to surprise or shock someone very much;Considering how badly they're paid and what little support they get, the dedication of these teachers <> me.
24;heyday;noun;the most successful or popular period of someone or something;In their <>, they sold as many records as all the other groups in the country put together.
25;radically;adv;completely or extremely;The accident <> changed the course of his life.
26;emergence;noun;the fact of something becoming known or starting to exist;One notable trend was the <> of a new type of software.
27;aforementioned;adj;mentioned earlier;The <> Mr Parkes then entered the cinema.`;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadDefaultVocabulary();
    setupFileUpload();
});

function loadDefaultVocabulary() {
    parseVocabulary(defaultVocab);
}

function setupFileUpload() {
    const fileInput = document.getElementById('vocabFile');
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                parseVocabulary(event.target.result);
                alert('Vocabulary file loaded successfully!');
            };
            reader.readAsText(file);
        }
    });
}

function parseVocabulary(text) {
    const lines = text.trim().split('\n');
    vocabulary = [];
    
    for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(';');
        if (parts.length >= 5) {
            vocabulary.push({
                word: parts[1].trim(),
                type: parts[2].trim(),
                meaning: parts[3].trim(),
                usage: parts[4].trim()
            });
        }
    }
}

function startMode(mode) {
    currentMode = mode;
    repetitions = parseInt(document.getElementById('repetitions').value);
    
    // Create words queue with repetitions
    wordsQueue = [];
    for (let i = 0; i < repetitions; i++) {
        wordsQueue.push(...vocabulary);
    }
    shuffleArray(wordsQueue);
    
    // Initialize previous count
    previousUniqueCount = new Set(wordsQueue.map(w => w.word)).size;
    
    // Hide mode selection, show quiz
    document.getElementById('modeSelection').style.display = 'none';
    document.getElementById('quizContainer').style.display = 'block';
    
    // Show appropriate mode
    if (mode === 'writing') {
        document.getElementById('writingMode').style.display = 'block';
        document.getElementById('multipleMode').style.display = 'none';
    } else {
        document.getElementById('writingMode').style.display = 'none';
        document.getElementById('multipleMode').style.display = 'block';
    }
    
    updateProgress();
    nextQuestion();
}

function nextQuestion() {
    if (wordsQueue.length === 0) {
        showCompletion();
        return;
    }
    
    // Clear previous feedback
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('feedback').className = 'feedback';
    document.getElementById('usage').innerHTML = '';
    document.getElementById('usage').style.display = 'none'; // Hide usage box
    
    // Get random word from queue
    const randomIndex = Math.floor(Math.random() * wordsQueue.length);
    currentWord = wordsQueue[randomIndex];
    correctAnswer = currentWord.word;
    
    // Display question
    document.getElementById('wordType').textContent = currentWord.type.toUpperCase();
    document.getElementById('question').textContent = currentWord.meaning;
    
    if (currentMode === 'writing') {
        document.getElementById('answerInput').value = '';
        document.getElementById('answerInput').focus();
    } else {
        generateMultipleChoice();
    }
    
    updateProgress();
}

function checkWritingAnswer() {
    const userAnswer = document.getElementById('answerInput').value.trim().toLowerCase();
    const correct = correctAnswer.toLowerCase();
    
    const feedbackEl = document.getElementById('feedback');
    const usageEl = document.getElementById('usage');
    
    if (userAnswer === correct) {
        feedbackEl.innerHTML = '✓ Correct! <div class="word-display"><span class="word-text">' + correctAnswer + '</span><button class="speak-btn" onclick="speakWord(\'' + correctAnswer + '\')">🔊</button></div>';
        feedbackEl.className = 'feedback correct';
        
        // Remove from queue
        const index = wordsQueue.findIndex(w => w.word === currentWord.word);
        if (index > -1) {
            wordsQueue.splice(index, 1);
        }
        
        setTimeout(() => {
            nextQuestion();
        }, 3000);
    } else {
        feedbackEl.innerHTML = '✗ Wrong! The correct answer is <div class="word-display"><span class="word-text">' + correctAnswer + '</span><button class="speak-btn" onclick="speakWord(\'' + correctAnswer + '\')">🔊</button></div>';
        feedbackEl.className = 'feedback wrong';
        
        // Add back to queue
        wordsQueue.push(currentWord);
    }
    
    // Show usage box after submission
    usageEl.textContent = `Usage: ${currentWord.usage.replace(/<>/g, correctAnswer)}`;
    usageEl.style.display = 'block';
}

function generateMultipleChoice() {
    const optionsEl = document.getElementById('options');
    optionsEl.innerHTML = '';
    
    // Get 3 random wrong answers
    const wrongAnswers = vocabulary
        .filter(v => v.word !== currentWord.word)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(v => v.meaning);
    
    // Combine with correct answer and shuffle
    const allOptions = [...wrongAnswers, currentWord.meaning];
    shuffleArray(allOptions);
    
    // Create option buttons
    allOptions.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = `${index + 1}. ${option}`;
        btn.onclick = () => checkMultipleChoice(option, btn);
        optionsEl.appendChild(btn);
    });
}

function checkMultipleChoice(selectedMeaning, btnElement) {
    const feedbackEl = document.getElementById('feedback');
    const usageEl = document.getElementById('usage');
    const allButtons = document.querySelectorAll('.option-btn');
    
    // Disable all buttons
    allButtons.forEach(btn => btn.style.pointerEvents = 'none');
    
    if (selectedMeaning === currentWord.meaning) {
        btnElement.classList.add('correct');
        feedbackEl.innerHTML = '✓ Correct! <div class="word-display"><span class="word-text">' + correctAnswer + '</span><button class="speak-btn" onclick="speakWord(\'' + correctAnswer + '\')">🔊</button></div>';
        feedbackEl.className = 'feedback correct';
        
        // Remove from queue
        const index = wordsQueue.findIndex(w => w.word === currentWord.word);
        if (index > -1) {
            wordsQueue.splice(index, 1);
        }
    } else {
        btnElement.classList.add('wrong');
        feedbackEl.innerHTML = '✗ Wrong! The correct word is <div class="word-display"><span class="word-text">' + correctAnswer + '</span><button class="speak-btn" onclick="speakWord(\'' + correctAnswer + '\')">🔊</button></div>';
        feedbackEl.className = 'feedback wrong';
        
        // Highlight correct answer
        allButtons.forEach(btn => {
            if (btn.textContent.includes(currentWord.meaning)) {
                btn.classList.add('correct');
            }
        });
        
        // Add back to queue
        wordsQueue.push(currentWord);
    }
    
    // Show usage box after submission
    usageEl.textContent = `Usage: ${currentWord.usage.replace(/<>/g, correctAnswer)}`;
    usageEl.style.display = 'block';
    
    setTimeout(() => {
        nextQuestion();
    }, 3500);
}

function updateProgress() {
    const total = vocabulary.length * repetitions;
    const remaining = wordsQueue.length;
    const completed = total - remaining;
    const uniqueRemaining = new Set(wordsQueue.map(w => w.word)).size;
    
    const percentage = (completed / total) * 100;
    document.getElementById('progressBar').style.width = percentage + '%';
    document.getElementById('progressText').textContent = `${remaining} / ${uniqueRemaining} unique words remaining`;
    
    // Show animation if unique count changed
    if (previousUniqueCount !== uniqueRemaining && previousUniqueCount !== 0) {
        const change = uniqueRemaining - previousUniqueCount;
        showCountAnimation(change);
    }
    
    previousUniqueCount = uniqueRemaining;
}

function showCountAnimation(change) {
    const container = document.querySelector('.progress-animation');
    
    // Remove any existing animation
    const existingAnimation = container.querySelector('.count-change');
    if (existingAnimation) {
        existingAnimation.remove();
    }
    
    // Create new animation element
    const animationEl = document.createElement('span');
    animationEl.className = 'count-change ' + (change > 0 ? 'positive' : 'negative');
    animationEl.textContent = change > 0 ? `+${change}` : change;
    
    container.appendChild(animationEl);
    
    // Remove after animation completes
    setTimeout(() => {
        animationEl.remove();
    }, 1000);
}

function showCompletion() {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('completion').style.display = 'block';
}

function backToMenu() {
    document.getElementById('modeSelection').style.display = 'block';
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('completion').style.display = 'none';
    document.getElementById('progressBar').style.width = '0%';
    document.getElementById('progressText').textContent = '0 / 0';
    previousUniqueCount = 0; // Reset counter
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Text-to-Speech function
function speakWord(word) {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8; // Slightly slower for clarity
        utterance.pitch = 1;
        utterance.volume = 1;
        
        window.speechSynthesis.speak(utterance);
    } else {
        alert('Text-to-speech is not supported in your browser.');
    }
}

// Add Enter key support for writing mode
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && currentMode === 'writing') {
        const input = document.getElementById('answerInput');
        if (document.activeElement === input && input.value.trim()) {
            checkWritingAnswer();
        }
    }
});
