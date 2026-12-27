document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("c");
  if (!container) return;

const viewss = [
  "https://raw.githubusercontent.com/lightspedfr/single/refs/heads/main/index.html",
  "https://cdn.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://gcore.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://originfastly.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://origin2.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://quantil.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://cdn.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://cdn.gitdelivr.in/gh/lightspedfr/single@latest/index.html",
  "https://cdn.jsdmirror.cn/gh/lightspedfr/single@main/index.html",
  "https://fastly.jsdelivr.net/gh/lightspedfr/single@latest/index.html",
  "https://cdn.zaka13.com/gh/lightspedfr/single@latest/index.html",
  "https://cdn.zaka.xx.kg/gh/lightspedfr/single@latest/index.html",
  "https://cdn.codethecode.blog/gh/lightspedfr/single@latest/index.html"
];

  const codeframe = document.createElementNS("http://www.w3.org/1999/xhtml", "iframe");
  codeframe.setAttribute("id", "f");
  codeframe.setAttribute("src", "about:blank");
  codeframe.style.width = "100vw";
  codeframe.style.height = "100vh";
  codeframe.style.border = "none";
  codeframe.style.display = "block";
  container.appendChild(codeframe);

  for (const views of viewss) {
    try {
      const response = await fetch(views);
      
      if (!response.ok) {
        continue; 
      }

      const html = await response.text();
      codeframe.srcdoc = html;
      break; // claude did 99% of this i have no fucking idea what this is
    } catch (error) {
      // blocked????? okay well try another mirror
      continue;
    }
  }
});
