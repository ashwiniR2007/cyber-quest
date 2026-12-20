let xp = 0;
let coins = 0;
let playerLevel = 1;

let currentWorld = 0;
let currentChallenge = 0;
let currentQuestion = 0;
let score = 0;
let foundClues = [];
let missionActive = false;
let completed = false;
let timeLeft = 120;
let timerInterval = null;
let questionAnswered = false;
let dailyRewardDate = "";
let dailyStreak = 0;
// AUTO SAVE SYSTEM

function saveProgress() {
    const progress = {
        xp: xp,
        coins: coins,
        playerLevel: playerLevel,
        completedWorlds: completedWorlds,
        purchasedRewards: purchasedRewards,
        selectedSkin: selectedSkin,
        certificateUnlocked: certificateUnlocked,
        dailyRewardDate: dailyRewardDate,
        dailyStreak: dailyStreak
    };

    localStorage.setItem("cyberquestProgress", JSON.stringify(progress));
}
// REWARD SHOP SYSTEM

let purchasedRewards = [];

function buyReward(item, price) {

    if (purchasedRewards.includes(item)) {
        alert("You already own this reward!");
        return;
    }

    if (coins < price) {
        alert("Not enough coins! Complete more missions.");
        return;
    }

    coins -= price;
    purchasedRewards.push(item);

    updateShop();
    saveProgress();

    byteTalk("Amazing! You unlocked a new reward!");

    alert("🎉 Reward purchased successfully!");
}

function updateShop() {

    document.getElementById("coins").textContent = coins;
    document.getElementById("shop-coins").textContent = coins;

    purchasedRewards.forEach(item => {

        const status = document.getElementById(item + "-status");

        if (status) {
            status.textContent = "✅ OWNED";
        }

        const card = status?.parentElement;
        const button = card?.querySelector("button");

        if (button) {
            button.textContent = "OWNED";
            button.disabled = true;
        }
    });
}
// BYTE SKIN SYSTEM

let selectedSkin = "default"; 
let certificateUnlocked = false;

function selectSkin(skin) {

    if (skin === "golden" && !purchasedRewards.includes("golden")) {
        alert("Buy Golden Byte from the shop first!");
        return;
    }

    if (skin === "cyber" && !purchasedRewards.includes("cyber")) {
        alert("Buy Cyber Byte from the shop first!");
        return;
    }

    selectedSkin = skin;

    const skins = {
        default: "🤖",
        golden: "🥇",
        cyber: "👾"
    };

    const preview = document.getElementById("bytePreview");

if (preview) {
    preview.textContent = skins[skin];
}

    document.getElementById("skinMessage").textContent =
        "🎉 " + skin.toUpperCase() + " BYTE SELECTED!";

    // Update game character
    const character = document.getElementById("game-character");

    if (character) {
        character.textContent = skins[skin];
    }

    saveProgress();

    byteTalk("Your new robot skin looks amazing!");
}
// LOAD SAVED PROGRESS

// LOAD SAVED PROGRESS

function loadProgress() {

    const saved = localStorage.getItem("cyberquestProgress");

    if (saved) {
        try {
            const progress = JSON.parse(saved);

            xp = progress.xp || 0;
            coins = progress.coins || 0;
            playerLevel = progress.playerLevel || 1;

            completedWorlds = progress.completedWorlds || [];
            purchasedRewards = progress.purchasedRewards || [];

            selectedSkin = progress.selectedSkin || "default";
            dailyRewardDate = progress.dailyRewardDate || "";
            dailyStreak = progress.dailyStreak || 0;
            certificateUnlocked = progress.certificateUnlocked || false;

        } catch (error) {
            console.error("Progress loading error:", error);
        }
    }

    const skins = {
        default: "🤖",
        golden: "🥇",
        cyber: "👾"
    };

    const preview = document.getElementById("bytePreview");

    if (preview) {
        preview.textContent = skins[selectedSkin] || skins.default;
    }

    const xpDisplay = document.getElementById("xp");
    const coinsDisplay = document.getElementById("coins");
    const levelDisplay = document.getElementById("player-level");
    const totalXPDisplay = document.getElementById("total-xp");

    if (xpDisplay) xpDisplay.textContent = xp;
    if (coinsDisplay) coinsDisplay.textContent = coins;
    if (levelDisplay) levelDisplay.textContent = playerLevel;
    if (totalXPDisplay) totalXPDisplay.textContent = xp;

    if (certificateUnlocked) {
        const status = document.getElementById("certificate-status");

        if (status) {
            status.textContent = "🏆 Certificate Unlocked!";
        }
    }

    completedWorlds.forEach(world => {

        unlockBadge(world);

        const nextCard =
            document.getElementById("world-" + (world + 1));

        if (nextCard) {
            nextCard.classList.remove("locked");
            nextCard.classList.add("unlocked");

            const button = nextCard.querySelector("button");

            if (button) {
                button.disabled = false;
                button.textContent = "PLAY GAME";
            }
        }
    });

    if (completedWorlds.length === 4) {
        unlockBadge(5);
    }

    const worldsDisplay =
        document.getElementById("worlds-completed");

    if (worldsDisplay) {
        worldsDisplay.textContent = completedWorlds.length + "/4";
    }

    updateWorldMap();
}
const games = {
    1: {
        title: "📧 Email Mystery",
        character: "🕵️",
        story: "Detective Byte needs your help! A mysterious email has arrived. Find the suspicious signs and protect the city!",
        challenges: [
            {
                emoji: "📩",
                title: "Unknown Sender",
                question: "An email comes from an unfamiliar address. What should you do?",
                answer: ["Trust it immediately", "Check the sender carefully", "Share your password"],
                correct: 1
            },
            {
                emoji: "🎁",
                title: "Prize Message",
                question: "An email says you won a prize you never entered for. What is safest?",
                answer: ["Click its link", "Share personal details", "Treat it as suspicious"],
                correct: 2
            },
            {
                emoji: "🔗",
                title: "Strange Link",
                question: "An unexpected email contains a strange link. What should you do?",
                answer: ["Avoid clicking and verify it", "Open it immediately", "Forward it to everyone"],
                correct: 0
            }
        ],
        quiz: [
            {
                question: "What is phishing?",
                options: ["A trick to steal information", "A computer game", "A safe email"],
                correct: 0
            },
            {
                question: "Should you share your email password?",
                options: ["Yes", "No", "Only with strangers"],
                correct: 1
            }
        ]
    },

    2: {
        title: "🏙️ Scam Street",
        character: "🦸",
        story: "Welcome to Scam Street! The city is full of suspicious offers. Help the superhero protect the citizens!",
        challenges: [
            {
                emoji: "🛍️",
                title: "Fake Shop",
                question: "A shop offers a very expensive phone at an unbelievable price. What should you do?",
                answer: ["Buy immediately", "Check the shop's authenticity", "Send payment quickly"],
                correct: 1
            },
            {
                emoji: "💸",
                title: "Money Message",
                question: "A stranger promises guaranteed money if you pay first. What is safest?",
                answer: ["Pay them", "Share bank details", "Avoid it and tell a trusted adult"],
                correct: 2
            },
            {
                emoji: "📞",
                title: "Fake Support",
                question: "Someone pretending to be customer support asks for a verification code. What should you do?",
                answer: ["Keep the code private", "Tell them the code", "Post it online"],
                correct: 0
            }
        ],
        quiz: [
            {
                question: "What is a warning sign of an online scam?",
                options: ["Unrealistic promises", "Official contact details", "Verified information"],
                correct: 0
            },
            {
                question: "What should you do about suspicious payment requests?",
                options: ["Pay immediately", "Verify independently", "Ignore all warnings"],
                correct: 1
            }
        ]
    },

    3: {
        title: "🏰 Password Kingdom",
        character: "🧙",
        story: "The Password Kingdom has lost its security shields! Help the wizard restore them with smart password decisions!",
        challenges: [
            {
                emoji: "🔐",
                title: "Secret Shield",
                question: "Which password habit is safer?",
                answer: ["Same password everywhere", "Unique passwords", "Share passwords"],
                correct: 1
            },
            {
                emoji: "🛡️",
                title: "Magic Protection",
                question: "What does two-factor authentication add?",
                answer: ["Another security check", "Free games", "More advertisements"],
                correct: 0
            },
            {
                emoji: "🗝️",
                title: "Password Vault",
                question: "Where can you safely manage unique passwords?",
                answer: ["Public comments", "A trusted password manager", "A shared social post"],
                correct: 1
            }
        ],
        quiz: [
            {
                question: "Should passwords be shared with friends?",
                options: ["Always", "Never", "Only online"],
                correct: 1
            },
            {
                question: "Why use unique passwords?",
                options: ["To reduce account risks", "To make accounts public", "To share them easily"],
                correct: 0
            }
        ]
    },

    4: {
        title: "📱 Social Media City",
        character: "🤖",
        story: "Welcome to Social Media City! Help Byte's friends make smart decisions and stay safe online!",
        challenges: [
            {
                emoji: "📸",
                title: "Private Photo",
                question: "A stranger asks for your private photo. What should you do?",
                answer: ["Send it", "Protect your privacy and tell a trusted adult", "Post it publicly"],
                correct: 1
            },
            {
                emoji: "👤",
                title: "Fake Profile",
                question: "An unfamiliar account sends a suspicious friend request. What is safest?",
                answer: ["Accept immediately", "Share your details", "Check carefully and report if suspicious"],
                correct: 2
            },
            {
                emoji: "💬",
                title: "Cyber Kindness",
                question: "You see someone being bullied online. What should you do?",
                answer: ["Join in", "Report it and seek trusted help", "Share the bullying"],
                correct: 1
            }
        ],
        quiz: [
            {
                question: "What should you keep private online?",
                options: ["Your home address", "Public weather updates", "General hobbies"],
                correct: 0
            },
            {
                question: "What should you do about cyberbullying?",
                options: ["Encourage it", "Report it and seek help", "Share it further"],
                correct: 1
            }
        ]
    }
};

function goToMissions() {
    document.getElementById("missions").scrollIntoView({
        behavior: "smooth"
    });
}

function startMission(world) {

    if (missionActive) return;
 byteTalk("Your mission starts now, Cyber Hero! Stay alert and choose wisely!");
    if (world > 1 && playerLevel < world) {
        alert("Complete earlier worlds to unlock this adventure!");
        return;
    }

    clearInterval(timerInterval);

    currentWorld = world;
    currentChallenge = 0;
    currentQuestion = 0;
    score = 0;
    foundClues = [];
    timeLeft = 120;
    missionActive = true;
    completed = false;
    questionAnswered = false;

    const game = games[world];

    document.getElementById("game-area").style.display = "block";
    document.getElementById("game-title").textContent = game.title;
    const skins = {
    default: "🤖",
    golden: "🥇",
    cyber: "👾"
};

document.getElementById("game-character").textContent =
    selectedSkin === "default" ? game.character : skins[selectedSkin];
    document.getElementById("story-text").textContent = game.story;
    document.getElementById("timer").textContent = timeLeft;
    document.getElementById("clue-count").textContent = "0";
    document.getElementById("game-feedback").textContent = "";

    document.getElementById("quiz-area").style.display = "none";

    document.getElementById("game-area").scrollIntoView({
        behavior: "smooth"
    });

    showChallenge();

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            missionActive = false;
            document.getElementById("game-feedback").textContent =
                "⏰ Time is up! Start the world again to retry.";
        }
    }, 1000);
}

function showChallenge() {

    const game = games[currentWorld];
    const challenge = game.challenges[currentChallenge];

    document.getElementById("mission-title").textContent =
        "Mission " + (currentChallenge + 1) + ": " + challenge.title;

    document.getElementById("challenge-area").innerHTML = `
        <div class="challenge-card">
            <div class="emoji">${challenge.emoji}</div>
            <p>${challenge.question}</p>
            ${challenge.answer.map((option, index) =>
                `<button onclick="answerChallenge(${index})">${option}</button>`
            ).join("")}
        </div>
    `;
}

function answerChallenge(answer) {

    if (!missionActive) return;

    const challenge = games[currentWorld].challenges[currentChallenge];

    const buttons = document.querySelectorAll("#challenge-area button");
    buttons.forEach(button => button.disabled = true);

    if (answer === challenge.correct) {
        score++;
        foundClues.push(currentChallenge);

        document.getElementById("game-feedback").textContent =
            "🎉 Correct! " + challenge.title + " completed!";
    } else {
        document.getElementById("game-feedback").textContent =
            "💡 Good try! Learn from the clue and continue.";
    }

    document.getElementById("clue-count").textContent =
        foundClues.length;

    currentChallenge++;

    if (currentChallenge < games[currentWorld].challenges.length) {
        setTimeout(showChallenge, 1000);
    } else {
        setTimeout(startQuiz, 1000);
    }
}

function startQuiz() {

    document.getElementById("challenge-area").style.display = "none";
    document.getElementById("quiz-area").style.display = "block";

    currentQuestion = 0;
    showQuestion();
}

function showQuestion() {

    const quiz = games[currentWorld].quiz[currentQuestion];

    questionAnswered = false;

    document.getElementById("question-text").textContent =
        quiz.question;

    document.getElementById("answer-feedback").textContent = "";

    document.getElementById("next-question").style.display = "none";

    document.getElementById("next-question").textContent =
        currentQuestion === games[currentWorld].quiz.length - 1
            ? "FINISH MISSION 🏆"
            : "NEXT ➡️";

    document.getElementById("answer-options").innerHTML =
        quiz.options.map((option, index) =>
            `<button onclick="selectQuizAnswer(${index})">${option}</button>`
        ).join("");
}

function selectQuizAnswer(answer) {

    if (questionAnswered || !missionActive) return;

    questionAnswered = true;

    const quiz = games[currentWorld].quiz[currentQuestion];

    document.querySelectorAll("#answer-options button").forEach(button => {
        button.disabled = true;
    });

    if (answer === quiz.correct) {
        score++;
        document.getElementById("answer-feedback").textContent =
            "✅ Correct answer! Excellent work!";
    } else {
        document.getElementById("answer-feedback").textContent =
            "💡 Good try! Keep learning!";
    }

    document.getElementById("next-question").style.display = "inline-block";
}

function nextQuestion() {

    if (!questionAnswered) return;

    currentQuestion++;

    if (currentQuestion < games[currentWorld].quiz.length) {
        showQuestion();
    } else {
        finishMission();
    }
}
let completedWorlds = [];
function unlockBadge(world) {
    const badge = document.getElementById("badge-" + world);

    if (badge && !badge.classList.contains("unlocked")) {
        badge.classList.remove("locked");
        badge.classList.add("unlocked");

        byteTalk("Congratulations! You unlocked a new achievement badge!");
    }
}
function finishMission() {

    if (completed) return;

    clearInterval(timerInterval);

    missionActive = false;
    completed = true;

    byteTalk("Amazing work, Cyber Hero! You completed your mission!");
    const earnedXP = score * 30;
    const earnedCoins = score * 10;

    xp += earnedXP;
    coins += earnedCoins;
    
    saveProgress();

    const oldLevel = playerLevel;

    playerLevel = Math.floor(xp / 100) + 1;

    document.getElementById("xp").textContent = xp;
    document.getElementById("coins").textContent = coins;
    document.getElementById("player-level").textContent = playerLevel;

    const passed = score >= 3;

    if (passed) {
        
        if (!completedWorlds.includes(currentWorld)) {
    completedWorlds.push(currentWorld);
    unlockBadge(currentWorld);
}

if (completedWorlds.length === 4) {
    unlockBadge(5);
}
updateWorldMap();
        const nextWorld = currentWorld + 1;

        if (nextWorld <= 4) {
            const nextCard = document.getElementById("world-" + nextWorld);

            nextCard.classList.remove("locked");
            nextCard.classList.add("unlocked");

            const button = nextCard.querySelector("button");
            button.disabled = false;
            button.textContent = "PLAY GAME";
        }
    }

    document.getElementById("result-character").textContent =
        passed ? "🏆" : "🤖";

    document.getElementById("result-title").textContent =
        passed ? "WORLD COMPLETED!" : "KEEP PRACTICING!";

    document.getElementById("result-message").textContent =
        `You scored ${score} points! You earned ${earnedXP} XP and ${earnedCoins} coins!`;

    if (playerLevel > oldLevel) {
        document.getElementById("result-message").textContent +=
            ` 🎉 LEVEL UP! You reached Level ${playerLevel}!`;
    }

    document.getElementById("result-modal").classList.add("show");
}

function closeResult() {

    document.getElementById("result-modal").classList.remove("show");

    document.getElementById("game-area").style.display = "none";

    document.getElementById("challenge-area").style.display = "grid";

    document.getElementById("quiz-area").style.display = "none";

    document.getElementById("missions").scrollIntoView({
        behavior: "smooth"
    });
}
// BYTE ROBOT ASSISTANT

function byteTalk(message) {
    const text = document.getElementById("byteText");

    if (text) {
        text.textContent = message;
    }
}

function byteSpeak() {
    const message = document.getElementById("byteText").textContent;

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);
        speech.lang = "en-US";
        speech.rate = 0.9;

        speechSynthesis.speak(speech);
    }
}

function closeByte() {
    document.getElementById("byteAssistant").style.display = "none";
}
// LOAD PROGRESS WHEN APP OPENS

window.addEventListener("DOMContentLoaded", function () {

    loadProgress();

    updateDailyRewardUI();

});
// INTERACTIVE WORLD MAP

function openMapWorld(world) {

    const card = document.getElementById("map-world-" + world);

    if (world !== 1 && !completedWorlds.includes(world - 1)) {
        document.getElementById("map-message").textContent =
            "🔒 Complete the previous world first!";
        return;
    }

    document.getElementById("map-message").textContent =
        "🚀 Entering " + games[world].title + "!";

    startMission(world);
}

function updateWorldMap() {

    for (let i = 1; i <= 4; i++) {

        const card = document.getElementById("map-world-" + i);

        if (!card) continue;

        const button = card.querySelector("button");

        if (completedWorlds.includes(i)) {

            card.classList.add("completed-world");
            card.classList.remove("locked-world");

            button.textContent = "✅ COMPLETED";

        } else if (i === 1 || completedWorlds.includes(i - 1)) {

            card.classList.remove("locked-world");

            button.textContent = "EXPLORE";

        } else {

            card.classList.add("locked-world");

            button.textContent = "🔒 LOCKED";
        }
    }
}
// BOSS BATTLE SYSTEM

let bossHealth = 100;
let bossQuestion = 0;
let bossActive = false;

const bossQuestions = [
    {
        question: "What is phishing?",
        options: ["A cyber trick to steal information", "A safe website", "A computer part"],
        correct: 0
    },
    {
        question: "Which password is safer?",
        options: ["123456", "password", "A long unique password"],
        correct: 2
    },
    {
        question: "A stranger asks for your OTP. What should you do?",
        options: ["Share it", "Keep it private", "Post it online"],
        correct: 1
    },
    {
        question: "What should you do with a suspicious link?",
        options: ["Click immediately", "Share it", "Avoid it and verify"],
        correct: 2
    },
    {
        question: "What does 2FA provide?",
        options: ["Extra account protection", "Free coins", "More followers"],
        correct: 0
    }
];

function startBossBattle() {

    if (completedWorlds.length < 4) {
        document.getElementById("boss-feedback").textContent =
            "🔒 Complete all 4 worlds to unlock Boss Battle!";
        return;
    }

    bossHealth = 100;
    bossQuestion = 0;
    bossActive = true;

    document.getElementById("boss-start-btn").style.display = "none";
    document.getElementById("boss-feedback").textContent =
        "⚔️ The battle begins! Protect Cyber City!";

    showBossQuestion();
}

function showBossQuestion() {

    const q = bossQuestions[bossQuestion];

    document.getElementById("boss-question-area").innerHTML = `
        <h3>Question ${bossQuestion + 1}/5</h3>
        <p>${q.question}</p>
        ${q.options.map((option, index) =>
            `<button onclick="answerBoss(${index})">${option}</button>`
        ).join("")}
    `;
}

function answerBoss(answer) {

    if (!bossActive) return;

    const q = bossQuestions[bossQuestion];

    document.querySelectorAll("#boss-question-area button")
        .forEach(button => button.disabled = true);

    if (answer === q.correct) {

        bossHealth -= 20;

        document.getElementById("boss-feedback").textContent =
            "🎉 Correct! You weakened the Dark Hacker!";

    } else {

        document.getElementById("boss-feedback").textContent =
            "💡 Not quite! Learn the security lesson and continue.";
    }

    document.getElementById("boss-health-bar").style.width =
        bossHealth + "%";

    document.getElementById("boss-health-text").textContent =
        "Boss Health: " + bossHealth + "%";

    bossQuestion++;

    setTimeout(() => {

        if (bossQuestion < bossQuestions.length) {
            showBossQuestion();
        } else {
            finishBossBattle();
        }

    }, 1000);
}

function finishBossBattle() {

    bossActive = false;

    if (bossHealth <= 0) {
certificateUnlocked = true;

document.getElementById("certificate-status").textContent =
    "🏆 Certificate Unlocked!";
        xp += 150;
        coins += 100;

        document.getElementById("boss-feedback").textContent =
            "🏆 YOU DEFEATED THE DARK HACKER! +150 XP +100 Coins!";

        document.getElementById("xp").textContent = xp;
        document.getElementById("coins").textContent = coins;

        playerLevel = Math.floor(xp / 100) + 1;

        document.getElementById("player-level").textContent = playerLevel;

        saveProgress();

    } else {

        document.getElementById("boss-feedback").textContent =
            "💪 The Dark Hacker escaped! Learn more and try again!";
    }

    document.getElementById("boss-question-area").innerHTML =
        "<h3>⚔️ Battle Finished!</h3>";

    document.getElementById("boss-start-btn").style.display = "inline-block";
    document.getElementById("boss-start-btn").textContent = "🔄 PLAY AGAIN";
}
// CERTIFICATE GENERATION

function generateCertificate() {

    if (!certificateUnlocked) {
        alert("Complete all 4 worlds and defeat the Dark Hacker first!");
        return;
    }

    const name = document.getElementById("player-name").value.trim();

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("certificate-name").textContent = name;

    document.getElementById("certificate-date").textContent =
        "Awarded on: " + new Date().toLocaleDateString();

    document.getElementById("certificate-card").style.display = "block";

    window.print();
}
// DAILY REWARDS SYSTEM

const dailyRewards = [10, 20, 30, 40, 50, 60, 100];

function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function updateDailyRewardUI() {

    const today = getTodayDate();

    const button = document.getElementById("claim-reward-btn");
    const message = document.getElementById("daily-message");
    const streak = document.getElementById("daily-streak");

    if (!button || !message || !streak) return;

    streak.textContent = "🔥 Current Streak: " + dailyStreak + " Days";

    const cards = document.querySelectorAll(".daily-card");

    cards.forEach((card, index) => {
        card.classList.toggle("claimed", index < dailyStreak);
    });

    if (dailyRewardDate === today) {

        button.disabled = true;
        button.textContent = "✅ ALREADY CLAIMED";

        message.textContent = "Come back tomorrow for your next reward!";

    } else {

        button.disabled = false;
        button.textContent = "🎁 CLAIM REWARD";

        message.textContent =
            "Day " + (dailyStreak % 7 + 1) + " reward is waiting!";
    }
}

function claimDailyReward() {

    const today = getTodayDate();

    if (dailyRewardDate === today) {
        alert("You already claimed today's reward!");
        return;
    }

    if (dailyRewardDate) {

        const previousDate = new Date(dailyRewardDate + "T00:00:00");
        const currentDate = new Date(today + "T00:00:00");

        const difference = Math.round(
            (currentDate - previousDate) / (1000 * 60 * 60 * 24)
        );

        if (difference !== 1) {
            dailyStreak = 0;
        }
    }

    dailyStreak++;

    const rewardDay = ((dailyStreak - 1) % 7);
    const reward = dailyRewards[rewardDay];

    coins += reward;
    dailyRewardDate = today;

    document.getElementById("coins").textContent = coins;

    const shopCoins = document.getElementById("shop-coins");

    if (shopCoins) {
        shopCoins.textContent = coins;
    }

    saveProgress();
    updateDailyRewardUI();

    byteTalk("Amazing! You collected your daily coins!");

    alert(
        "🎉 Daily Reward Claimed!\n" +
        "You received " + reward + " coins!"
    );
}