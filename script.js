// ////////////////////////////////////////////////////////
// DEEP PERSONALITY ANALYSIS - ADVANCED JS ARCHITECTURE
// ////////////////////////////////////////////////////////

const psychologicalMatrix = [
    {
        question: "1. When you find yourself in a completely unknown and stressful situation, what is your immediate mental reaction?",
        options: [
            { text: "I immediately step back into my mind to analyze the facts, map out every possible outcome, and search for the most logical explanation.", score: "thinker" },
            { text: "I embrace the challenge instantly, rely on my fierce inner drive, and take control of the situation to push forward to victory.", score: "achiever" },
            { text: "I focus on the people around me, making sure everyone feels safe, heard, and protected, trying to maintain emotional balance.", score: "harmony" },
            { text: "I don't stress at all; I view it as an exciting adventure, trust my deep intuition, and adapt fluidly to whatever comes next.", score: "spirit" }
        ]
    },
    {
        question: "2. Which of these environments makes your inner soul feel the most at peace and completely recharged?",
        options: [
            { text: "A quiet, dark room filled with books, code, or complex puzzles that challenge my brain and let me solve secrets alone.", score: "thinker" },
            { text: "A fast-paced arena, a stage, or a boardroom where I can visibly work hard, win, and see my big goals come to life.", score: "achiever" },
            { text: "A cozy family dinner, a warm gathering with close friends, or anywhere I can actively help and care for someone I love.", score: "harmony" },
            { text: "A wild forest, an unplanned road trip, or a hidden beach where I can feel completely free and explore with no strict schedule.", score: "spirit" }
        ]
    },
    {
        question: "3. Imagine you have to make a massive, life-changing choice. What is your ultimate guiding light?",
        options: [
            { text: "Pure cold logic, hard data, and heavy research. Feelings shouldn't cloud facts.", score: "thinker" },
            { text: "My ambition and whether this choice will elevate my career, my status, and make me stronger.", score: "achiever" },
            { text: "My heart and conscience. I will only choose a path that brings happiness and peace to the people I love.", score: "harmony" },
            { text: "My deep gut feeling. I want a path that feels authentic, unique, and doesn't trap me in a boring routine.", score: "spirit" }
        ]
    },
    {
        question: "4. What is your biggest, most terrifying inner fear that you actively try to avoid in life?",
        options: [
            { text: "Being perceived as unknowledgeable, making an illogical mistake, or losing control over my mind.", score: "thinker" },
            { text: "Failure, showing signs of weakness, or living an ordinary life without achieving anything monumental.", score: "achiever" },
            { text: "Being abandoned, experiencing conflict with loved ones, or seeing people suffer without being able to heal them.", score: "harmony" },
            { text: "Losing my absolute freedom, feeling trapped in a boring 9-to-5 loop, and becoming just another face in the crowd.", score: "spirit" }
        ]
    },
    {
        question: "5. When someone close to you is going through a rough time and crying, how do you handle it?",
        options: [
            { text: "I listen quietly and immediately try to find a practical, logical solution to fix their actual problem.", score: "thinker" },
            { text: "I remind them of their inner strength, inspire them to stand up, and motivate them to go out and conquer the hardship.", score: "achiever" },
            { text: "I hug them tightly, validate every single feeling they have, and stay by their side so they never feel alone.", score: "harmony" },
            { text: "I try to lift their heavy spirit by sharing a unique perspective on life or taking them out on a fun distraction.", score: "spirit" }
        ]
    }
];

const personalityProfiles = {
    thinker: {
        title: "The Deep Thinker (The Philosopher) 🌊🧠",
        analysis: "Your mind operates like a highly advanced computer, constantly analyzing the hidden patterns of the universe. You possess a rare intellectual depth that allows you to remain exceptionally calm while others panic around you. Solitude is not loneliness for you; it is your ultimate powerhouse where you deconstruct complex ideas and solve deep mysteries. You approach life with cautious logic and value hard facts above temporary, unstable emotions. Your biggest strength is your brilliant problem-solving capability, making you the ultimate advisor in any crisis. Never stop questioning the world, for your insights are bound to discover profound truths."
    },
    achiever: {
        title: "The Driven Achiever (The Conqueror) ⚡🐏",
        analysis: "You are a powerhouse of pure, unadulterated ambition and unstoppable willpower, much like a true warrior entering a grand battlefield. You do not merely participate in life; you enter it to win, conquer, and leave an unforgettable mark on history. Obstacles do not frighten you; they simply act as fuel that ignites your fierce inner drive to prove everyone wrong. You hold yourself to extremely high standards and naturally command respect, stepping into leadership positions with effortless confidence. Your focus is sharp as a laser beam, and you despise laziness or average mindsets. Remember that your strength is monumental, and when channeled with wisdom, you can literally move mountains and reshape reality."
    },
    harmony: {
        title: "The Harmony Seeker (The Guardian Angel) 🌿🌸",
        analysis: "You possess a deeply beautiful, empathetic soul that radiates immense warmth, comfort, and safety to everyone lucky enough to cross your path. Your emotional intelligence is extraordinarily high, allowing you to read the hidden pain of others before they even speak a word. You are the ultimate protector and healer of your circle, always prioritizing the happiness and peace of your loved ones above your own desires. Conflict wounds you deeply, which is why you spend your beautiful energy building bridges, creating harmony, and offering unconditional support. Your presence is like a peaceful sanctuary in a chaotic world. Never forget that your boundless kindness is not a weakness; it is the rarest and most powerful form of strength on this Earth."
    },
    spirit: {
        title: "The Free Spirit (The Cosmic Explorer) 🌌🧭",
        analysis: "You are a beautifully untamed force of nature, a wild soul that simply cannot be caged by societal expectations or boring, repetitive routines. You view life as a magnificent, unpredictable playground meant to be explored with absolute freedom, curiosity, and childlike wonder. Your intuition is your primary compass, and you possess an incredible ability to adapt fluidly to any chaotic change that comes your way. You find magic in the mundane, value authenticity above fake status, and constantly seek unique experiences that feed your creative mind. Your open-minded energy is deeply contagious, bringing a breath of fresh air wherever you go. Stay wild, stay free, and continue dancing to the beat of your own beautiful drum."
    }
};

let currentMatrixIndex = 0;
let psychologicalPoints = { thinker: 0, achiever: 0, harmony: 0, spirit: 0 };

const questionText = document.getElementById('question-text');
const optionsHolder = document.getElementById('options-holder');
const quizCard = document.getElementById('question-card');
const verdictScreen = document.getElementById('verdict-screen');
const personalityTypeTitle = document.getElementById('personality-type-title');
const personalityFullAnalysis = document.getElementById('personality-full-analysis');
const restartAnalysisBtn = document.getElementById('restart-analysis-btn');

function initializeAnalysis() {
    currentMatrixIndex = 0;
    psychologicalPoints = { thinker: 0, achiever: 0, harmony: 0, spirit: 0 };
    verdictScreen.classList.add('hidden-view');
    quizCard.classList.remove('hidden-view');
    loadNextMatrixStep();
}

function loadNextMatrixStep() {
    optionsHolder.innerHTML = '';
    let currentStep = psychologicalMatrix[currentMatrixIndex];
    questionText.textContent = currentStep.question;

    currentStep.options.forEach(option => {
        const optionBtn = document.createElement('button');
        optionBtn.textContent = option.text;
        optionBtn.addEventListener('click', () => processSelection(option.score));
        optionsHolder.appendChild(optionBtn);
    });
}

function processSelection(selectedScore) {
    psychologicalPoints[selectedScore]++;
    currentMatrixIndex++;

    if (currentMatrixIndex < psychologicalMatrix.length) {
        loadNextMatrixStep();
    } else {
        revealPsychologicalVerdict();
    }
}

function revealPsychologicalVerdict() {
    quizCard.classList.add('hidden-view');
    verdictScreen.classList.remove('hidden-view');

    let winningType = Object.keys(psychologicalPoints).reduce((a, b) => psychologicalPoints[a] > psychologicalPoints[b] ? a : b);
    let finalProfile = personalityProfiles[winningType];

    personalityTypeTitle.textContent = finalProfile.title;
    personalityFullAnalysis.textContent = finalProfile.analysis;
}

restartAnalysisBtn.addEventListener('click', initializeAnalysis);

// Initialize on page load
initializeAnalysis();
