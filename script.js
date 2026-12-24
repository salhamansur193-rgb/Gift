// ===============================
// ENVELOPE
// ===============================

const envelope = document.getElementById("envelope");

const instruction = document.getElementById("instruction");

const musicSection = document.getElementById("musicSection");

const mainScene = document.getElementById("mainScene");

const englishText = document.getElementById("englishText");

const arabicText = document.getElementById("arabicText");

const endingText = document.getElementById("endingText");

let isOpened = false;


// ===============================
// LETTER CONTENT
// ===============================

const arabicMessage =
    "حبيت نهديك الرساله هذه ك هديه بما انه السنه ايام و هتم و هنبدو سنه جديده حبيت نقولك شكرا على وجودك معاي و لانك مره مره تسمع في فضفتي  و بعض الاحيان واقف معاي ايه صح مرات تكون حقير و بارد لكن قاعد من الناس الي نعتبر فيهم قريبين عليا  صح يمكن منعرفش نعبر بكلامي و مرات ردودي مستفزه ههههههههه مع انك تستهال لكن جديات لافيو لانك في حياتي صفصف و انشاء الله السنه الجديده تكون سنه خير عليك يارب و لافيوو هلبااااااا";

const endingMessage =
    "With love, always ♡";


// ===============================
// TYPEWRITER EFFECT
// ===============================

function typeText(element, text, speed, callback) {

    let index = 0;

    function writeCharacter() {

        if (index < text.length) {

            element.textContent += text.charAt(index);

            index++;

            setTimeout(writeCharacter, speed);

        } else {

            if (callback) {
                callback();
            }

        }

    }

    writeCharacter();

}


// ===============================
// OPEN ENVELOPE
// ===============================

envelope.addEventListener("click", function () {

    if (isOpened) {
        return;
    }

    isOpened = true;

    envelope.classList.add("open");

    playSong();
    rainRoses();

mainScene.classList.add("opened");

    instruction.textContent = "A little surprise for you ♡";

    instruction.style.opacity = "0";


    // Wait until the letter reaches its place

    setTimeout(function () {

        // Start English message

        typeText(
            englishText,
            englishMessage,
            45,

            function () {

                // Start Arabic message

                setTimeout(function () {

                    typeText(
                        arabicText,
                        arabicMessage,
                        65,

                        function () {

                            // Final message

                            setTimeout(function () {

                                typeText(
                                    endingText,
                                    endingMessage,
                                    85,

                                    function () {

                                        // Show music after writing

                                        musicSection.classList.add("show");

                                    }
                                );

                            }, 400);

                        }
                    );

                }, 400);

            }
        );

    }, 2600);

});


// ===============================
// VINYL ROTATION
// ===============================

const vinyl = document.getElementById("vinyl");

function startVinyl() {

    vinyl.classList.add("spinning");

}

function stopVinyl() {

    vinyl.classList.remove("spinning");

}


// ===============================
// SPOTIFY PLAYER
// ===============================

window.onSpotifyIframeApiReady = (IFrameAPI) => {

    const element = document.getElementById("spotify-player");

    const options = {

        uri: "spotify:track:2PPN1HFpVotjq7oJIqQbnx",

        width: "100%",

        height: 152

    };

    IFrameAPI.createController(

        element,

        options,

        (controller) => {

            spotify = controller;

            controller.addListener(

                "playback_update",

                (event) => {

                    if (event.data.isPaused) {

                        stopVinyl();

                    } else {

                        startVinyl();

                    }

                }

            );

        }

    );

};

// ===============================
// SONG
// ===============================

const song = document.getElementById("song");
let spotify = null;
let hasSong = true;   // becomes false if static/song.mp3 is missing

function noSong() { hasSong = false; }
song.addEventListener("error", noSong);
if (song.error) noSong();

song.addEventListener("canplay", () => {
    document.querySelector(".spotify-player").style.display = "none";
});
song.addEventListener("play", startVinyl);
song.addEventListener("pause", stopVinyl);

function playSong() {
    if (hasSong) {
        song.play().catch(() => { if (spotify) spotify.play(); });
    } else if (spotify) {
        spotify.play();
    }
}

// tap the record to pause / play
vinyl.addEventListener("click", () => {
    if (!hasSong) { if (spotify) spotify.togglePlay(); return; }
    song.paused ? song.play() : song.pause();
});
song.load();


// ===============================
// HEARTS AND ROSES
// ===============================

function drop(symbol, className, seconds, delay) {
    const item = document.createElement("span");
    item.textContent = symbol;
    item.className = className;
    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = 16 + Math.random() * 22 + "px";
    item.style.animationDuration = seconds + "s";
    item.style.animationDelay = delay + "s";
    document.querySelector(".background").appendChild(item);
    return item;
}

for (let i = 0; i < 22; i++) {
    drop("♥", "heart", 10 + Math.random() * 10, -Math.random() * 20);
}

function rainRoses() {
    for (let i = 0; i < 45; i++) {
        const rose = drop("🌹", "rose", 4 + Math.random() * 3, Math.random() * 4);
        rose.addEventListener("animationend", () => rose.remove());
    }
}
