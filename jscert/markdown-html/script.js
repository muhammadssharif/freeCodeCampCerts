const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let html = markdownInput.value;

  // Headings first (### before ## before #); allow leading spaces/tabs only
  html = html.replace(/^[ \t]*###[ \t]+(.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^[ \t]*##[ \t]+(.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^[ \t]*#[ \t]+(.+)$/gm, "<h1>$1</h1>");

  // Blockquotes at line start
  html = html.replace(/^[ \t]*> (.+)$/gm, "<blockquote>$1</blockquote>");

  // Images before links
  html = html.replace(/!\[([^\]]*)\]\(([^)]*)\)/g, '<img alt="$1" src="$2">');
  html = html.replace(/\[([^\]]*)\]\(([^)]*)\)/g, '<a href="$2">$1</a>');

  // Bold before italic; greedy so **a *b*** nests correctly
  html = html.replace(/\*\*(.+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/__(.+)__/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+)\*/g, "<em>$1</em>");
  html = html.replace(/_(.+)_/g, "<em>$1</em>");

  return html;
}

markdownInput.addEventListener("input", () => {
  const html = convertMarkdown();
  htmlOutput.textContent = html;
  preview.innerHTML = html;
});
