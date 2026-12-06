(() => {
  const list = document.getElementById("publication-list");
  const controls = document.getElementById("publication-filters");
  if (!list || !controls) return;
  const articles = Array.from(list.querySelectorAll(".publication"));
  const buttons = Array.from(list.querySelectorAll("button[data-filter]"));
  if (!articles.length || !buttons.length) return;

  function selectTopic(topic) {
    for (const article of articles) {
      const matches = topic === "all" || article.dataset.topics.split(" ").includes(topic);
      article.hidden = !matches;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.filter === topic));

  }

  for (const button of buttons) {
    button.disabled = false;
    button.addEventListener("click", () => selectTopic(button.dataset.filter));
  }
  controls.hidden = false;
  selectTopic("all");
})();
