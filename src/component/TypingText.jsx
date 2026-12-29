import { useEffect, useState } from "react";

const words = [
  "Full-Stack Developer",
  "Front-End Developer",
  "Back-End Developer",
  "Software Engineer",
  "Web Developer",
];

function TypingText() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const done = !deleting && text === word;
    // وقفة بعد اكتمال الكلمة، والمسح أسرع من الكتابة
    const delay = done ? 1500 : deleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (done) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <h2>
      {text}
      <span className="typing_cursor">|</span>
    </h2>
  );
}

export default TypingText;