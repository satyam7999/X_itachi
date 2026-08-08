/**
 * Custom text splitting utility — replacement for GSAP SplitText
 * Splits text into individual characters or lines for animation
 */

export function splitIntoChars(element: HTMLElement): HTMLElement[] {
  const text = element.textContent || "";
  element.innerHTML = "";
  element.setAttribute("aria-label", text);

  return text.split("").map((char) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.className = "char";
    span.style.display = "inline-block";
    span.style.overflow = "hidden";
    element.appendChild(span);
    return span;
  });
}

export function splitIntoWords(element: HTMLElement): HTMLElement[] {
  const text = element.textContent || "";
  element.innerHTML = "";
  element.setAttribute("aria-label", text);

  return text.split(" ").map((word, i, arr) => {
    const span = document.createElement("span");
    span.textContent = word + (i < arr.length - 1 ? " " : "");
    span.className = "word";
    span.style.display = "inline-block";
    span.style.overflow = "hidden";
    element.appendChild(span);
    return span;
  });
}

export function splitIntoLines(element: HTMLElement): HTMLElement[] {
  const words = element.querySelectorAll<HTMLElement>(".word");
  if (words.length === 0) return [];

  const lines: HTMLElement[][] = [];
  let currentLine: HTMLElement[] = [];
  let currentTop = -1;

  words.forEach((word) => {
    const top = word.getBoundingClientRect().top;
    if (currentTop === -1) currentTop = top;
    if (Math.abs(top - currentTop) > 5) {
      lines.push([...currentLine]);
      currentLine = [];
      currentTop = top;
    }
    currentLine.push(word);
  });
  if (currentLine.length) lines.push(currentLine);

  return lines.map((lineWords) => {
    const wrapper = document.createElement("div");
    wrapper.className = "line-wrapper";
    wrapper.style.overflow = "hidden";
    lineWords[0].parentNode?.insertBefore(wrapper, lineWords[0]);
    lineWords.forEach((w) => wrapper.appendChild(w));
    return wrapper;
  });
}
