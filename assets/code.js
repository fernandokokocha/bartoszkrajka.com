const LANGUAGES = { js: "javascript", ts: "typescript" };

document.querySelectorAll("pre[class*='lang-'] > code").forEach((code) => {
  const short = code.parentElement.className.match(/\blang-(\w+)/)[1];
  const language = LANGUAGES[short];
  if (!language) return;

  code.classList.add(`language-${language}`);
  hljs.highlightElement(code);
});
