const testButton = document.querySelector("#test-button");
const testResult = document.querySelector("#test-result");

testButton.addEventListener("click", () => {
  const checkedAt = new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date());

  testResult.textContent = `JavaScriptは正常に動作しています（確認時刻: ${checkedAt}）。`;
});
