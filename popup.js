async function importMovie(baseUrl, imdb_id, rating, date) {
  const requestUrl = new URL(baseUrl);
  requestUrl.searchParams.set("imdb_id", imdb_id);
  requestUrl.searchParams.set("rating", rating);
  requestUrl.searchParams.set("date", date);
  return fetch(requestUrl, {
    crossDomain: true,
  });
}

function toggleInputs(inputs) {
  return inputs.map((i) => (i.disabled = !i.disabled));
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#importForm");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const [imdbEv, ratingEv, dateEv, baseUrlEv, sButton] = e.target;
    const inputs = [imdbEv, ratingEv, dateEv, baseUrlEv];
    const [imdb, rating, date, baseUrl] = inputs.map((i) => i.value);
    try {
      toggleInputs([...inputs, sButton]);
      const response = await importMovie(baseUrl, imdb, rating, date);
      console.log({ response });
    } catch (error) {
      console.error(error);
    } finally {
      toggleInputs([...inputs, sButton]);
    }
  });
  const imdbIdInput = document.querySelector("#imdbId");
  chrome.tabs.query(
    {
      active: true,
      lastFocusedWindow: true,
    },
    function (tabs) {
      var tab = tabs[0];
      const [id] = /tt\d+/gi.exec(tab.url);
      imdbIdInput.value = id;
    }
  );
});
