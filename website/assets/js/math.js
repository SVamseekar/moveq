document.querySelectorAll(".math-box").forEach(function (box) {
  var tex = box.textContent.trim();
  box.innerHTML = katex.renderToString(tex, {
    displayMode: true,
    throwOnError: false,
  });
});

renderMathInElement(document.body, {
  delimiters: [
    { left: "\\(", right: "\\)", display: false },
    { left: "\\[", right: "\\]", display: true },
  ],
  throwOnError: false,
});
