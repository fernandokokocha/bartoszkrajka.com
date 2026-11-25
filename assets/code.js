const DECLARED_LANGUAGES = { js: "javascript", ts: "typescript", plain: "plaintext" };
const GUESSABLE_LANGUAGES = ["ruby", "bash", "yaml", "javascript", "typescript", "xml", "css", "json"];

hljs.configure({ languages: GUESSABLE_LANGUAGES });

document.querySelectorAll("pre").forEach((pre) => {
  const target = pre.querySelector("code") || pre;
  const declared = pre.className.match(/\blang-(\w+)/);
  if (declared) target.classList.add(`language-${DECLARED_LANGUAGES[declared[1]]}`);
  hljs.highlightElement(target);
});
