window.addEventListener("load", () => {
  const loading = document.getElementById("loading");

  if (loading) {
    setTimeout(() => {
      loading.style.opacity = "0";

      setTimeout(() => {
        loading.style.display = "none";
      }, 500);
    }, 1000);
  }
});

const text = "Web Learner | Future Game Developer | Student from Medan";
let i = 0;
const typingElement = document.getElementById("typing");

if (typingElement) {
  function typing() {
    if (i < text.length) {
      typingElement.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 65);
    }
  }

  typing();
}

const bgm = document.getElementById("bgm");
const musicToggle = document.getElementById("musicToggle");

if (bgm && musicToggle) {
  const musicIcon = musicToggle.querySelector(".music-icon");
  const musicText = musicToggle.querySelector(".music-text");

  bgm.volume = 0.3;

  let isMusicPlaying = false;

  function updateMusicIcon(playing) {
    if (playing) {
      musicIcon.textContent = "♫";
      musicText.textContent = "Music On";
      musicToggle.classList.add("playing");
    } else {
      musicIcon.textContent = "♪";
      musicText.textContent = "Music Off";
      musicToggle.classList.remove("playing");
    }
  }

  bgm.play()
    .then(() => {
      isMusicPlaying = true;
      updateMusicIcon(true);
    })
    .catch(() => {
      isMusicPlaying = false;
      updateMusicIcon(false);
    });

  document.body.addEventListener(
    "click",
    function playFirstTime() {
      if (!isMusicPlaying && bgm.paused) {
        bgm.play()
          .then(() => {
            isMusicPlaying = true;
            updateMusicIcon(true);
          })
          .catch(() => {});
      }
    },
    { once: true }
  );

  musicToggle.addEventListener("click", (event) => {
    event.stopPropagation();

    if (bgm.paused) {
      bgm.play()
        .then(() => {
          isMusicPlaying = true;
          updateMusicIcon(true);
        })
        .catch(() => {});
    } else {
      bgm.pause();
      isMusicPlaying = false;
      updateMusicIcon(false);
    }
  });

  bgm.addEventListener("ended", () => {
    bgm.currentTime = 0;
    bgm.play().catch(() => {});
  });
}

function revealElements() {
  document.querySelectorAll(".reveal").forEach((element) => {
    const top = element.getBoundingClientRect().top;

    if (top < window.innerHeight - 80) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealElements);

document.addEventListener("DOMContentLoaded", () => {
  revealElements();
});

const currentLocation =
  window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navbar a").forEach((link) => {
  if (link.getAttribute("href") === currentLocation) {
    link.classList.add("active");
  }
});