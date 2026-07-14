const music = document.getElementById("music");
const openBtn = document.getElementById("openBtn");
const cover = document.getElementById("cover");
const letterPage = document.getElementById("letterPage");
const letterText = document.getElementById("letterText");
const loveBtn = document.getElementById("loveBtn");
const heartContainer = document.getElementById("heartContainer");

const message = `Hi, love. Welcome to YL2!! ❤️

I wish and pray na sabay ulit tayong ma-promote to YL3. Hehe. Sana kayanin natin, babe. Lalo na ngayon, parang tayo na lang talaga.

Recently, I've been feeling a little ousted from our group. Ang liit na lang ng space ko ngayon, and I know na ikaw, anytime, pwede mo pa ring makausap yung friends mo before.

Wala naman akong selos or anything, mahal.

Nafifeel ko lang na... alam mo 'yon?

Ikaw yung pinaka-OG sa group niyo, pero kanina, parang galit sila sa'kin.

Hindi ko lang maintindihan bakit ganun.

Parang ang laki ng tingin nilang kasalanan ko sa kanila, when in fact, kay Jobe talaga ako may pinakamalaking kasalanan.

I love you, mahal. ❤️

Ikaw yung dahilan kung bakit gusto kong magsikap pa lalo at pagbutihin ang pag-aaral ko.

Gusto kong patunayan sa kanila na kaya ko rin.

Pero at the same time, I know it doesn't feel right kung revenge yung magiging dahilan ng knowledge at success ko.

Mas gusto kong gawin 'to para sa sarili natin at sa future natin.

Yun lang naman, mahal.

Please don't leave me, kasi ikaw na lang talaga yung meron ako sa school. 🥺

Good luck, bebe!!

Kaya natin 'to.

I'm always proud of you.

I love you so much.

🤍`;

openBtn.addEventListener("click", () => {

    cover.style.opacity = "0";

    setTimeout(() => {

        cover.style.display = "none";

        letterPage.style.display = "flex";

        typeWriter();

        music.play().catch(() => {});

    }, 700);

});

function typeWriter() {

    let i = 0;

    const speed = 30;

    function type() {

        if (i < message.length) {

            letterText.innerHTML += message.charAt(i);

            letterPage.scrollTop = letterPage.scrollHeight;

            i++;

            setTimeout(type, speed);

        }

    }

    type();

}

loveBtn.addEventListener("click", explodeHearts);

function explodeHearts() {

    for (let i = 0; i < 120; i++) {

        createHeart();

    }

}

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = Math.random() > 0.5 ? "❤️" : "🌸";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.bottom = "-30px";

    heart.style.fontSize = (18 + Math.random() * 22) + "px";

    heart.style.animationDuration = (3 + Math.random() * 4) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}

setInterval(() => {

    const petal = document.createElement("div");

    petal.className = "heart";

    petal.innerHTML = Math.random() > 0.6 ? "🌸" : "💖";

    petal.style.left = Math.random() * window.innerWidth + "px";

    petal.style.top = "-40px";

    petal.style.fontSize = (16 + Math.random() * 16) + "px";

    petal.style.animation = `floatHeart ${6 + Math.random() * 5}s linear forwards`;

    heartContainer.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 10000);

}, 500);

document.addEventListener("mousemove", e => {

    if (Math.random() > 0.9) {

        const sparkle = document.createElement("div");

        sparkle.innerHTML = "✨";

        sparkle.style.position = "fixed";

        sparkle.style.left = e.clientX + "px";

        sparkle.style.top = e.clientY + "px";

        sparkle.style.pointerEvents = "none";

        sparkle.style.opacity = "1";

        sparkle.style.transition = "1s";

        document.body.appendChild(sparkle);

        setTimeout(() => {

            sparkle.style.opacity = "0";

            sparkle.style.transform = "translateY(-20px)";

        }, 10);

        setTimeout(() => {

            sparkle.remove();

        }, 1000);

    }

});