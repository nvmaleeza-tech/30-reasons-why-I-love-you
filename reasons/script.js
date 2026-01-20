const reasons = [
"𐙚 You make me smile genuinely baby.🧸ིྀ",
"𐙚 Your voice is my favourite ♪🦋♪",
"𐙚 You always understand me no matter what darling 💗.",
"𐙚 You make every little thing memorable ❀",
"𐙚 You feel like my home ♡⃛.",
"𐙚 Your words soothe me in a way nothing else does ✿",
"𐙚 You even make my ordinary days special ❤.",
"𐙚 You are incredibly handsomeeeeeeeee ♥.",
"𐙚 Your eyes are my favourite babyy 𓍢🌷͙֒",
"𐙚 You make me feel loved dailyy°🦢.",
"𐙚 You are the kind I've ever dreamt of 𖹭",
"𐙚 You are very very very charmingg damn you ᰔ",
"𐙚 You believe in me even when I don't 💗ྀི",
"𐙚 You make me laugh uncontrollablyy so muchh 🎀⋆",
"𐙚 Your voicee, ahh it is soo lovely to my ears ࣪ ִֶָ☾.",
"𐙚 You accept me as I am literally ☘︎݁˖",
"𐙚 You make sacrifices for us for me so muchhh˚🪷.",
"𐙚 You love me unconditionally and so much babyy ❁",
"𐙚 You make me feel butterfliess tbhhh 🤭.",
"𐙚 You make me feel peace when I'm literally mad in anger 🌸.",
"𐙚 You made my lifee live worthyy ❤︎",
"𐙚 You encourage me every day tbh and motivate me ahh ‧₊♡🪐",
"𐙚 You are just so so so so Handsomeee andd cutee Cutieeeee omgg 🐻ིྀ",
"𐙚 Did I said that how much fking handsome you are??? 🍓ྀི",
"𐙚 And how freaking raspy your voice is?? ₊˚⊹♡",
"𐙚 You are the best part of me best of me ❀°🫧",
"𐙚 You are patient and understanding so much with me, literally so muchh baby ♡⋆˚",
"𐙚 You are just the best and best and minee 🦋⃟💗᪲᪲᪲",
"𐙚 You are the sweetest and best thing ever happened in my life, really... -♡´-",
"𐙚 You are simply perfect to me. so damn perfect, My boyy ♡ꫂ❁"
];

const finalNote = "💌 Babyy these aren't just all reasons, my love can't be expressed in words to be honest and these are just some of them, I love you so much 💖";

let index = 0;

function nextReason() {
    index++;
    const text = document.getElementById("reasonText");
    const counter = document.getElementById("counter");

    // Trigger reflow for animation
    text.classList.remove("fade-slide");
    void text.offsetWidth;
    text.classList.add("fade-slide");

    if (index < reasons.length) {
        text.innerText = reasons[index];
        counter.innerText = `${index + 1} / 30`;
    } else {
        // Final note
        text.innerText = finalNote;
        counter.innerText = `💖`;
        text.classList.add("final-note");
        document.querySelector("button").style.display = "none";
    }
}

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

// Start floating hearts continuously
setInterval(createHeart, 500);
