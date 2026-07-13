// ===========================
// ELEMENTS
// ===========================

const splashScreen = document.getElementById("splashScreen");
const mainMenu = document.getElementById("mainMenu");
const gameScreen = document.getElementById("gameScreen");
const creditsScreen = document.getElementById("creditsScreen");
const settingsScreen = document.getElementById("settingsScreen");

const newGameBtn = document.getElementById("newGameBtn");
const loadGameBtn = document.getElementById("loadGameBtn");
const creditsBtn = document.getElementById("creditsBtn");
const settingsBtn = document.getElementById("settingsBtn");

const creditsBack = document.getElementById("creditsBack");
const settingsBack = document.getElementById("settingsBack");
const backButton = document.getElementById("backButton");

const musicToggle = document.getElementById("musicToggle");
const music = document.getElementById("bgMusic");

const tutorialPopup = document.getElementById("tutorialPopup");

const gameArea = document.getElementById("gameArea");

const gun = document.getElementById("gun");

const shotCount = document.getElementById("shotCount");
const enemyCount = document.getElementById("enemyCount");
const healthDisplay = document.getElementById("healthDisplay");
const timeSurvived = document.getElementById("timeSurvived");

const gameOverScreen = document.getElementById("gameOverScreen");

const finalEnemies = document.getElementById("finalEnemies");
const finalShots = document.getElementById("finalShots");
const finalTime = document.getElementById("finalTime");
const finalRank = document.getElementById("finalRank");

const playAgainBtn = document.getElementById("playAgainBtn");

// ===========================
// GAME VARIABLES
// ===========================

let shots = 0;
let kills = 0;
let health = 3;

let tutorialShowing = false;
let musicOn = true;

let gameRunning = false;

let startTime = 0;

let gunY = window.innerHeight / 2;

let recoil = 0;

let lastFrame = 0;

let spawnTimer = 0;

let spawnDelay = 1500;

let enemySpeed = 220;

// ===========================
// ARRAYS
// ===========================

const buns = [];

const enemies = [];

// ===========================
// ENEMY IMAGES
// ===========================

const enemySprites = [

    "images/enemy1.png",

    "images/enemy2.png",

    "images/enemy3.png"

];
// ===========================
// SPLASH SCREEN
// ===========================

setTimeout(() => {

    splashScreen.classList.add("hidden");
    mainMenu.classList.remove("hidden");

    music.volume = 0.4;

    music.play().catch(() => {

        console.log("Music will start after user interaction.");

    });

}, 3000);

// ===========================
// MENU BUTTONS
// ===========================

newGameBtn.addEventListener("click", () => {

    startGame();

});

loadGameBtn.addEventListener("click", () => {

    alert("No saved games found.");

});

creditsBtn.addEventListener("click", () => {

    mainMenu.classList.add("hidden");
    creditsScreen.classList.remove("hidden");

});

settingsBtn.addEventListener("click", () => {

    mainMenu.classList.add("hidden");
    settingsScreen.classList.remove("hidden");

});

// ===========================
// BACK BUTTONS
// ===========================

creditsBack.addEventListener("click", () => {

    creditsScreen.classList.add("hidden");
    mainMenu.classList.remove("hidden");

});

settingsBack.addEventListener("click", () => {

    settingsScreen.classList.add("hidden");
    mainMenu.classList.remove("hidden");

});

backButton.addEventListener("click", () => {

    endGame();

    gameScreen.classList.add("hidden");
    mainMenu.classList.remove("hidden");

});

// ===========================
// MUSIC
// ===========================

musicToggle.addEventListener("click", () => {

    if (musicOn) {

        music.pause();
        musicToggle.textContent = "Music: OFF";

    } else {

        music.play();
        musicToggle.textContent = "Music: ON";

    }

    musicOn = !musicOn;

});

// Browsers require interaction before audio.

document.addEventListener("click", () => {

    if (music.paused && musicOn) {

        music.play().catch(() => {});

    }

}, { once: true });

// ===========================
// TUTORIAL
// ===========================

tutorialPopup.addEventListener("click", () => {

    tutorialPopup.classList.add("hidden");

    tutorialShowing = false;

    startTime = performance.now();

    lastFrame = performance.now();

    gameRunning = true;

    requestAnimationFrame(gameLoop);

});

// ===========================
// PLAY AGAIN
// ===========================

playAgainBtn.addEventListener("click", () => {

    gameOverScreen.classList.add("hidden");

    startGame();

});

// ===========================
// START GAME
// ===========================

function startGame() {

    mainMenu.classList.add("hidden");

    gameScreen.classList.remove("hidden");

    tutorialPopup.classList.remove("hidden");

    tutorialShowing = true;

    gameRunning = false;

    shots = 0;
    kills = 0;
    health = 3;

    recoil = 0;

    spawnDelay = 1500;
    enemySpeed = 220;
    spawnTimer = 0;

    shotCount.textContent = "0";
    enemyCount.textContent = "0";
    healthDisplay.textContent = "❤️ ❤️ ❤️";
    timeSurvived.textContent = "00:00";

    buns.forEach(b => b.element.remove());
    enemies.forEach(e => e.element.remove());

    buns.length = 0;
    enemies.length = 0;

}

// ===========================
// END GAME
// ===========================

function endGame() {

    gameRunning = false;

    buns.forEach(b => b.element.remove());
    enemies.forEach(e => e.element.remove());

    buns.length = 0;
    enemies.length = 0;

}
// ===========================
// PLAYER CONTROLS
// ===========================

window.addEventListener("mousemove", (e) => {

    if (!gameRunning) return;

    gunY = Math.max(
        80,
        Math.min(
            window.innerHeight - 120,
            e.clientY
        )
    );

});

window.addEventListener("touchmove", (e) => {

    if (!gameRunning) return;

    gunY = Math.max(
        80,
        Math.min(
            window.innerHeight - 120,
            e.touches[0].clientY
        )
    );

    e.preventDefault();

}, { passive: false });

gameArea.addEventListener("click", shoot);

gameArea.addEventListener("touchstart", (e) => {

    if (!gameRunning) return;

    e.preventDefault();

    shoot();

}, { passive: false });

// ===========================
// SHOOT
// ===========================

function shoot() {

    if (!gameRunning) return;

    shots++;

    shotCount.textContent = shots;

    recoil = -15;

    const bun = document.createElement("img");

    bun.src = "images/bun.png";

    bun.className = "bun";

    const x = 260;

    const y = gunY - 25;

    bun.style.left = x + "px";
    bun.style.top = y + "px";

    gameArea.appendChild(bun);

    buns.push({

        element: bun,

        x,

        y,

        width: 45,

        height: 45,

        speed: 900

    });

}

// ===========================
// ENEMY SPAWNING
// ===========================

function spawnEnemy() {

    const enemy = document.createElement("img");

    enemy.className = "enemy";

    enemy.src = enemySprites[
        Math.floor(Math.random() * enemySprites.length)
    ];

    const x = window.innerWidth + 120;

    const y = Math.random() * (window.innerHeight - 180);

    enemy.style.left = x + "px";
    enemy.style.top = y + "px";

    gameArea.appendChild(enemy);

   enemies.push({

    element: enemy,

    x: x,

    y: y,

    width: 120,

    height: 120,

    speed: enemySpeed,

    health: 3,

    hitCooldown: false

});

}
// ===========================
// GAME LOOP
// ===========================

function gameLoop(timestamp) {

    if (!gameRunning) return;

    const delta =
        (timestamp - lastFrame) / 1000;

    lastFrame = timestamp;

    recoil += (0 - recoil) * 0.25;

    gun.style.transform =
        `translateX(${recoil}px)`;

    gun.style.top =
        (gunY - gun.offsetHeight / 2) + "px";

    // -----------------------
    // Spawn timer
    // -----------------------

    spawnTimer -= delta * 1000;

    if (spawnTimer <= 0) {

        spawnEnemy();

        spawnTimer = spawnDelay;

    }

    // -----------------------
    // Move buns
    // -----------------------

    for (let i = buns.length - 1; i >= 0; i--) {

        const bun = buns[i];

        bun.x += bun.speed * delta;

        bun.element.style.left =
            bun.x + "px";

        if (bun.x > window.innerWidth + 100) {

            bun.element.remove();

            buns.splice(i, 1);

        }

    }

    // -----------------------
    // Move enemies
    // -----------------------

    for (let i = enemies.length - 1; i >= 0; i--) {

        const enemy = enemies[i];

        enemy.x -= enemy.speed * delta;

        enemy.element.style.left =
            enemy.x + "px";

        // Enemy reached player

        if (enemy.x < -enemy.width) {

            enemy.element.remove();

            enemies.splice(i, 1);

            health--;

            healthDisplay.textContent =
                "❤️".repeat(health);

            if (health <= 0) {

                gameOver();

                return;

            }

        }

    }

    checkCollisions();
    updateTimer();
    updateDifficulty();

    requestAnimationFrame(gameLoop);

}

// ===========================
// COLLISION DETECTION
// ===========================

function checkCollisions() {

    for (let i = enemies.length - 1; i >= 0; i--) {

        const enemy = enemies[i];

        const enemyRect = enemy.element.getBoundingClientRect();

        for (let j = buns.length - 1; j >= 0; j--) {

            const bun = buns[j];

            const bunRect = bun.element.getBoundingClientRect();

            if (

                bunRect.left < enemyRect.right &&
                bunRect.right > enemyRect.left &&
                bunRect.top < enemyRect.bottom &&
                bunRect.bottom > enemyRect.top

            ) {

                console.log("HIT!");

                // Remove bun
                bun.element.remove();
                buns.splice(j, 1);

                // Damage enemy
                enemy.health--;

                console.log("Enemy health:", enemy.health);

                // Flash when hit
                enemy.element.style.filter = "brightness(2)";

                enemy.element.animate(
                    [
                        { transform: "translateX(0px)" },
                        { transform: "translateX(10px)" },
                        { transform: "translateX(0px)" }
                    ],
                    {
                        duration: 120
                    }
                );

                setTimeout(() => {

                    enemy.element.style.filter = "";

                }, 100);

                // Dead?
                if (enemy.health <= 0) {

                    enemy.element.remove();

                    enemies.splice(i, 1);

                    kills++;

                    enemyCount.textContent = kills;

                }

                break;

            }

        }

    }

}

// ===========================
// TIMER
// ===========================

function updateTimer() {

    const seconds = Math.floor(
        (performance.now() - startTime) / 1000
    );

    const mins = Math.floor(seconds / 60);

    const secs = seconds % 60;

    timeSurvived.textContent =
        String(mins).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0");

}

// ===========================
// DIFFICULTY
// ===========================

function updateDifficulty() {

    const seconds =
        (performance.now() - startTime) / 1000;

    spawnDelay = Math.max(

        450,

        1500 - seconds * 10

    );

    enemySpeed =

        220 + seconds * 3;

}

// ===========================
// GAME OVER
// ===========================

function gameOver() {

    gameRunning = false;

    // Remove all buns
    buns.forEach(b => b.element.remove());

    // Remove all enemies
    enemies.forEach(e => e.element.remove());

    buns.length = 0;
    enemies.length = 0;

    finalEnemies.textContent = kills;

    finalShots.textContent = shots;

    finalTime.textContent = timeSurvived.textContent;

    finalRank.textContent = getRank(kills);

    gameOverScreen.classList.remove("hidden");

}

// ===========================
// RANKS
// ===========================

function getRank(score) {

    if (score < 10)
        return "Fresh Baker";

    if (score < 25)
        return "Bread Defender";

    if (score < 50)
        return "Master Baker";

    if (score < 100)
        return "Bun Slayer";

    return "The Bunfather";

}

// ===========================
// UPDATE GAME LOOP
// ===========================

/*

    checkCollisions();

    updateTimer();

    updateDifficulty();

    requestAnimationFrame(gameLoop);

}

*/

// ===========================
// KEEP GUN INSIDE SCREEN
// ===========================

window.addEventListener("resize", () => {

    gunY = Math.min(

        window.innerHeight - 100,

        gunY

    );

});
