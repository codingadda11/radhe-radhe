// // radhe108.js

// let count = 1;

// const interval = setInterval(() => {
//   console.log(`${count}. 🌸 Radhe Radhe 🌸`);
//   count++;

//   if (count > 108) {
//     clearInterval(interval);
//   }
// }, 300);


// typingColorLyrics.js

const colors = [
  "\x1b[31m", // Red
  "\x1b[32m", // Green
  "\x1b[33m", // Yellow
  "\x1b[34m", // Blue
  "\x1b[35m", // Magenta
  "\x1b[36m", // Cyan
];

const reset = "\x1b[0m";

const lyrics = [
  "❤️ Je tu thodi ghabraajya...🎉",
  "❤️ Meri yaad tenne ajaa...",
  "❤️ Tu de diye awaz re...",
  "❤️ Main aa jaunga...",
  "❤️ Todun duniya ki reet re...",
  "❤️ Ke haar re...",
  "❤️ Ke jeet manne chahiye...",
  "❤️ Teri preet main nibha jaunga... ❤️"
];

let lineIndex = 0;

function typeLine(text, color, callback) {
  let charIndex = 0;

  function typeChar() {
    if (charIndex < text.length) {
      process.stdout.write(color + text[charIndex] + reset);
      charIndex++;
      setTimeout(typeChar, 70); // typing speed
    } else {
      process.stdout.write("\n");
      callback();
    }
  }

  typeChar();
}

function printLyrics() {
  if (lineIndex < lyrics.length) {
    const color = colors[lineIndex % colors.length];

    typeLine(lyrics[lineIndex], color, () => {
      lineIndex++;
      setTimeout(printLyrics, 700);
    });
  }
}

printLyrics();