document.addEventListener("DOMContentLoaded", function () {
  const caption = document.getElementById("caption");
  const loadingContainer = document.querySelector(".loading_container");
  const suspectsContainer = document.querySelector(".suspect_container");
  const resultContainer = document.querySelector(".result_container");
  const suspectPopup = document.querySelector(".popup");
  const suspects = document.querySelectorAll(".suspect_card");

  const characterLinks = {
    요다: "https://www.starwars.com/",
    "달렉 섹": "https://tardis.fandom.com/wiki/Dalek_Sec",
    멘티스: "https://www.marvel.com/characters/mantis",
    베놈: "https://en.wikipedia.org/wiki/Venom_(character)",
    미니언즈: "https://www.illumination.com/movie/minions/",
    제노모프: "https://en.wikipedia.org/wiki/Alien_(franchise)",
    "우는 천사": "https://www.doctorwho.tv/characters/weeping-angels",
    그루트: "https://www.marvel.com/characters/groot",
  };

  function startTypingSequence() {
    if (!caption) return;

    const firstMessage = "수신되었습니다.";
    const secondMessage =
      "'인류를 말살시키기 위해' ㅁㅁㅁ이 지구로 가고 있습니다";
    const finalMessage = "범인을 밝혀 인류를 구해주세요!!";

    const firstChars = Array.from(firstMessage);
    const secondChars = Array.from(secondMessage);
    const finalChars = Array.from(finalMessage);

    let index = 0;
    let isTyping = true;
    let sequenceState = 0;

    const typingSpeed = 150;
    const eraseSpeed = 100;
    const delayBeforeSwitch = 1000;

    caption.textContent = "";
    caption.style.textAlign = "left";

    function loop() {
      if (sequenceState === 0) {
        caption.style.textAlign = "left";
        if (index < firstChars.length) {
          caption.textContent = firstChars.slice(0, index + 1).join("");
          index++;
          setTimeout(loop, typingSpeed);
        } else {
          setTimeout(() => {
            isTyping = false;
            sequenceState = 1;
            loop();
          }, delayBeforeSwitch);
        }
      } else if (sequenceState === 1) {
        if (!isTyping) {
          if (index > 0) {
            caption.textContent = firstChars.slice(0, index - 1).join("");
            index--;
            setTimeout(loop, eraseSpeed);
          } else {
            setTimeout(() => {
              caption.style.textAlign = "center";
              isTyping = true;
              sequenceState = 2;
              index = 0;
              loop();
            }, delayBeforeSwitch);
          }
        }
      } else if (sequenceState === 2) {
        if (isTyping) {
          if (index < secondChars.length) {
            caption.textContent = secondChars.slice(0, index + 1).join("");
            index++;
            setTimeout(loop, typingSpeed);
          } else {
            setTimeout(() => {
              isTyping = false;
              sequenceState = 3;
              loop();
            }, delayBeforeSwitch);
          }
        }
      } else if (sequenceState === 3) {
        if (!isTyping) {
          if (index > 0) {
            caption.textContent = secondChars.slice(0, index - 1).join("");
            index--;
            setTimeout(loop, eraseSpeed);
          } else {
            setTimeout(() => {
              isTyping = true;
              sequenceState = 4;
              index = 0;
              loop();
            }, delayBeforeSwitch);
          }
        }
      } else if (sequenceState === 4) {
        if (isTyping) {
          if (index < finalChars.length) {
            caption.textContent = finalChars.slice(0, index + 1).join("");
            index++;
            setTimeout(loop, typingSpeed);
          } else {
            setTimeout(() => {
              loadingContainer.hidden = true;
              suspectsContainer.hidden = false;
            }, 1500);
          }
        }
      }
    }

    loop();
  }

  startTypingSequence();

  const openPopup = () => suspectPopup.classList.add("open");
  const closePopup = () => suspectPopup.classList.remove("open");

  const suspectSelect = (e) => {
    const popupImg = suspectPopup.querySelector(".suspect_modal_img img");
    const infoLink = suspectPopup.querySelector("a");
    const selectedName =
      e.currentTarget.querySelector(".suspect_img").dataset.suspectName;

    popupImg.src = e.currentTarget.querySelector(".suspect_img img").src;
    infoLink.href = characterLinks[selectedName] || "#";

    openPopup();
  };

  function typing(index = 0, text, callback) {
    const msgEl = resultContainer.querySelector(".result_message");
    if (index < text.length) {
      msgEl.textContent += text[index];
      index++;
      setTimeout(() => typing(index, text, callback), 150);
    } else if (callback) {
      callback();
    }
  }

  const suspectResult = () => {
    closePopup();
    suspectsContainer.hidden = true;
    resultContainer.hidden = false;

    const selectedEl = suspectsContainer.querySelector(
      ".selected .suspect_img"
    );
    const selectedName = selectedEl.dataset.suspectName;
    const resultMsgEl = resultContainer.querySelector(".result_message");
    const resultImg = resultContainer.querySelector(".result_suspect img");
    resultImg.src = selectedEl.querySelector("img").src;

    resultMsgEl.classList.add("typing-cursor");
    resultMsgEl.textContent = "";

    if (selectedName === "달렉 섹") {
      const winText = `‘${selectedName}’ 님은 범인이 맞았습니다!!`;

      typing(0, winText, () => {
        setTimeout(() => {
          resultMsgEl.style.transition = "opacity 1s ease";
          resultMsgEl.style.opacity = "0";

          setTimeout(() => {
            resultMsgEl.classList.remove("typing-cursor");
            resultMsgEl.textContent = "YOU WIN";
            resultMsgEl.style.color = "#ffea00";
            resultMsgEl.style.fontSize = "64px";
            resultMsgEl.style.fontWeight = "700";
            resultMsgEl.style.opacity = "0";
            resultMsgEl.style.transition = "opacity 1s ease";
            setTimeout(() => {
              resultMsgEl.style.opacity = "1";
            }, 100);

            setTimeout(() => {
              resultContainer.hidden = true;
              loadingContainer.hidden = false;
              resultMsgEl.textContent = "";
              resultMsgEl.removeAttribute("style");
              startTypingSequence();
            }, 3000);
          }, 2000);
        }, 8000);
      });
    } else {
      const loseText = `‘${selectedName}’ 님은 범인이 아니었습니다`;

      typing(0, loseText, () => {
        setTimeout(() => {
          resultContainer.hidden = true;
          loadingContainer.hidden = false;
          resultMsgEl.textContent = "";
          resultMsgEl.removeAttribute("style");
          startTypingSequence();
        }, 10000);
      });
    }
  };

  suspects.forEach((el) => {
    el.addEventListener("click", function (e) {
      suspects.forEach((s) => s.classList.remove("selected"));
      el.classList.add("selected");
      suspectSelect(e);
    });
  });

  suspectPopup.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("mouseover", () => {
      suspectPopup
        .querySelectorAll("button")
        .forEach((el) => el.classList.remove("hover"));
      btn.classList.add("hover");
    });

    btn.addEventListener("click", (e) => {
      if (e.target.id === "submit") {
        suspectResult();
      } else if (e.target.id === "cancel") {
        closePopup();
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (
      !e.target.closest(".suspect_popup") &&
      !e.target.closest(".suspect_card")
    ) {
      suspectPopup.classList.remove("open");
    }
  });
});
