const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const container = document.querySelector('.container');
const question = document.getElementById('question');
const imageContainer = document.getElementById('image-container');
const gifContent = document.getElementById('gif-content');
const btnGroup = document.querySelector('.btn-group');

let yesScale = 1;
let noClickCount = 0;

// ป้อน URL ของ Discord Webhook ตรงนี้เพื่อให้ระบบแจ้งเตือนเข้า Discord ครับ
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1474115971676373265/miRu9uV29MBGtFuZYn98dw5S1mj6O_AOD-MbPNBfNudXZqnmKWB3jt_NLleU7fa34Zi5";

// Initialize starting positions inside the relative btn-group
function initButtons() {
    yesBtn.style.position = 'absolute';
    yesBtn.style.left = '20%'; // Further apart
    yesBtn.style.top = '50%';
    yesBtn.style.transform = 'translate(-50%, -50%)';

    noBtn.style.position = 'absolute';
    noBtn.style.left = '80%';
    noBtn.style.top = '50%';
    noBtn.style.transform = 'translate(-50%, -50%)';
}
initButtons();

// Function to move the "No" button
function moveButton() {
    const groupWidth = btnGroup.clientWidth;
    const groupHeight = btnGroup.clientHeight;
    const noWidth = noBtn.offsetWidth;
    const noHeight = noBtn.offsetHeight;

    // Movement area is strictly inside btnGroup
    const padding = 10;
    const maxX = groupWidth - noWidth - padding;
    const maxY = groupHeight - noHeight - padding;

    let randomX, randomY;
    let attempts = 0;

    while (attempts < 100) {
        randomX = padding + Math.random() * (maxX - padding);
        randomY = padding + Math.random() * (maxY - padding);

        // Update No button position temporarily to get its current rect
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';

        const noRect = noBtn.getBoundingClientRect();
        const yesRect = yesBtn.getBoundingClientRect();
        const margin = 20;

        const isOverlappingYes = !(noRect.right < yesRect.left - margin ||
            noRect.left > yesRect.right + margin ||
            noRect.bottom < yesRect.top - margin ||
            noRect.top > yesRect.bottom + margin);

        if (!isOverlappingYes) {
            break;
        }
        attempts++;
    }

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transform = 'none'; // Remove centering transform
    noBtn.style.margin = '0';

    // Grow the Yes button
    yesScale += 0.2;
    yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;

    // Check click limit
    noClickCount++;
    if (noClickCount >= 7) {
        noBtn.style.display = 'none';
        yesBtn.style.transform = 'translate(-50%, -50%) scale(4)';
        yesBtn.style.zIndex = '100';
        yesBtn.textContent = 'ไปดิ! ❤️';
    }
}

// Dodging logic - Move only on click/touch now
noBtn.addEventListener('click', () => {
    moveButton();
});

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent accidental triggers
    moveButton();
});

// Success logic
yesBtn.addEventListener('click', () => {
    // Reveal a heart-felt message and a celebrate gif
    question.innerHTML = "เย้! งั้นเจอกันนะค้าบ พี่สาวสุดสวย❤️✨";

    // An even happier celebrating cat gif!
    gifContent.src = "img/cat.gif";

    // Hide the buttons
    document.querySelector('.btn-group').style.display = 'none';

    // Add confetti or more hearts? (Pure CSS/JS)
    createConfetti();

    // ส่งแจ้งเตือน
    sendNotification();
});

function sendNotification() {
    if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL === "YOUR_DISCORD_WEBHOOK_URL_HERE") {
        console.log("กรุณาใส่ Discord Webhook URL เพื่อรับการแจ้งเตือน");
        return;
    }

    const payload = {
        content: "🎬✨ **มีคนตอบตกลงแล้วนะ!**\n\nพี่สาวสุดสวยตอบตกลงไปดูหนังกับคุณแล้ววว! ❤️💖",
        embeds: [{
            title: "Movie Date Invitation Result",
            color: 16723309, // Pink color
            description: "สถานะ: **ตกลง (Yes!)** 🍿🎬",
            timestamp: new Date().toISOString()
        }]
    };

    fetch(DISCORD_WEBHOOK_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    })
        .then(response => console.log("แจ้งเตือนส่งเรียบร้อย!"))
        .catch(error => console.error("เกิดข้อผิดพลาดในการส่งแจ้งเตือน:", error));
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.classList.add('confetti');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        document.body.appendChild(heart);

        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

// Inline styles for confetti as it's small
const style = document.createElement('style');
style.innerHTML = `
.confetti {
    position: fixed;
    top: -50px;
    z-index: 999;
    pointer-events: none;
    animation: fall linear forwards;
}

@keyframes fall {
    to {
        transform: translateY(110vh) rotate(360deg);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);
