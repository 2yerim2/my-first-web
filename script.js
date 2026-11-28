// 라이트/다크 모드 스위치 (세 페이지 공통)

var root = document.documentElement;

// 1) 저장된 선택이 있으면 그것을, 없으면 컴퓨터 설정을 따른다 (깜빡임 방지를 위해 먼저 실행)
var saved = localStorage.getItem("theme");
var theme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.setAttribute("data-theme", theme);

// 2) 화면이 준비되면 우측 상단에 스위치 버튼을 만든다
document.addEventListener("DOMContentLoaded", function () {
  var button = document.createElement("button");
  button.type = "button";
  button.className = "theme-switch";
  button.setAttribute("role", "switch");
  button.innerHTML = '<span class="label"></span><span class="track"></span>';
  document.body.appendChild(button);

  function render() {
    var dark = root.getAttribute("data-theme") === "dark";
    button.setAttribute("aria-checked", dark ? "true" : "false");
    button.querySelector(".label").textContent = dark ? "🌙 다크" : "☀️ 라이트";
  }

  button.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    render();
  });

  render();
});
