const texts = document.querySelector(".texts");

window.SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new (window.SpeechRecognition ||
  window.webkitSpeechRecognition)();

recognition.interimResults = true;

let p = document.createElement("p");

document.getElementById("languageSelect").addEventListener("change", (e) => {
  recognition.lang = e.target.value;
  console.log("Language changed to:", recognition.lang);
});

recognition.addEventListener("result", (e) => {
  texts.appendChild(p);

  console.log("e", e);
  const text = Array.from(e.results)
    .map((result) => result[0])
    .map((result) => result.transcript)
    .join("");

  p.innerText = text;
  //   if (e.results[0].isFinal) {
  //     if (text.includes("how are you")) {
  //       p = document.createElement("p");
  //       p.classList.add("replay");
  //       p.innerText = "I am fine";
  //       texts.appendChild(p);
  //     }
  //     if (
  //       text.includes("what's your name") ||
  //       text.includes("what is your name")
  //     ) {
  //       p = document.createElement("p");
  //       p.classList.add("replay");
  //       p.innerText = "My Name is Cifar";
  //       texts.appendChild(p);
  //     }
  //   if (text.includes("open song")) {
  //     p = document.createElement("p");
  //     p.classList.add("replay");
  //     p.innerText = "opening youtube channel";
  //     texts.appendChild(p);
  //     console.log("opening youtube");
  //     window.open(
  //       "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1"
  //     );
  //   }
  //     p = document.createElement("p");
  //   }
});

recognition.addEventListener("end", () => {
  recognition.start();
});

recognition.start();
