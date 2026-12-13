// ===================================
// HAPPY BIRTHDAY JYOTI ❤️
// ===================================


// 1. PHOTO SEQUENCE

const photoSequence = [
    1, 7, 3, 12, 5, 6,
    2, 8, 9, 10, 11, 4,
    13, 18, 15, 16, 17, 14
];

const totalPhotos = photoSequence.length;

let currentPhoto = 0;
let slideshowTimer;


// 2. COMPLIMENTS

const compliments = [
  "Cutee tu lag rahi ho ,iss filter mai....❤️",

  "Hamari sabse pyari photo...📸",

  "Hayeee kya lag rahi hai aap.....✨",

  "Ohoooo,aap hottt to hai..🔥",

  "Ismai tu mai bhi pyari lag rahi ho,aapke sath🌸",

  "Aapko dekh kar hamari niyat kharab ho rahii hai...😁",

  "Masttt lag rahi hai, pookie ekdam..💫",

  "Aapki Kajal ne... meri najar lagne se bacha liya..🧿",

  "Hamari sakhii..... 💟",

  "Meri favourite photo,kyaaa lag rahi haiii aap...💕",

  "Meri billi mausi ji...😸",

  "Aapki iss adaa..per ham marr gyee....👀✨",

  "Sabad nahi mil rahee,aapne jo pose diya haii...omgggg 😍",

  "Do choti mai pyari to lag rahi hai aap....💛",

  "Hamari pehli photo ek sath...jo story ya status lagane layak thi.. 💌",

  "Iss mai to mai bhi cuteee lag rahi ho... 🫠😁",

  "Hamari pagalpanti...🤭😂",
  
  "Love you, Madam Ji! 🎂❤️"
    
];


// 3. START MEMORIES

function startMemories() {

    clearTimeout(slideshowTimer);

    document.getElementById("welcome")
        .classList.add("hidden");

    document.getElementById("ending")
        .classList.add("hidden");

    document.getElementById("memories")
        .classList.remove("hidden");

    currentPhoto = 0;

    showPhoto();

}


// 4. SHOW ONE PHOTO

function showPhoto() {

    const photo =
        document.getElementById("memoryPhoto");

    const caption =
        document.getElementById("photoCaption");

    const compliment =
        document.getElementById("compliment");

    const counter =
        document.getElementById("counter");

    const button =
        document.getElementById("nextButton");

    const polaroid =
        document.getElementById("polaroid");


    // Animation restart

    polaroid.style.animation = "none";

    void polaroid.offsetWidth;

    polaroid.style.animation = "appear 1s ease";


    // SAME PHOTO SEQUENCE

    const photoNumber = photoSequence[currentPhoto];

    photo.src = `photos/photo${photoNumber}.jpg`;

    caption.textContent =
        `Memory ${currentPhoto + 1} ❤️`;

    compliment.textContent =
        compliments[currentPhoto];

    counter.textContent =
        `${String(currentPhoto + 1).padStart(2, "0")} / ${totalPhotos}`;


    // Button text

    button.textContent =
        currentPhoto === totalPhotos - 1
        ? "See Final Surprise ✨"
        : "Next Memory →";


    // Automatic slideshow after 4 seconds

    clearTimeout(slideshowTimer);

    slideshowTimer = setTimeout(() => {

        nextPhoto();

    }, 4000);

}


// 5. NEXT PHOTO

function nextPhoto() {

    clearTimeout(slideshowTimer);

    currentPhoto++;

    if (currentPhoto < totalPhotos) {

        showPhoto();

    } else {

        document.getElementById("memories")
            .classList.add("hidden");

        document.getElementById("ending")
            .classList.remove("hidden");

        showGallery();

    }

}


// 6. SHOW ALL PHOTOS TOGETHER

function showGallery() {

    const gallery =
        document.getElementById("photoGallery");

    gallery.innerHTML = "";


    // SAME SEQUENCE AS SLIDESHOW

    photoSequence.forEach((number, index) => {

        const img = document.createElement("img");

        img.src = `photos/photo${number}.jpg`;

        img.alt = `Memory ${number}`;

        img.style.animationDelay =
            `${index * 0.08}s`;

        gallery.appendChild(img);

    });

}


// 7. REWATCH MEMORIES

function rewatch() {

    startMemories();

}
