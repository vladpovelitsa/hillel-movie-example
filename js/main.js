const BASE_URL = "http://www.omdbapi.com/?apikey=21eac196&";
const searchForm = document.forms["search-form"];
const container = document.querySelector("main");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = event.target.elements.query.value;

  fetchMovie(query);

  event.target.reset();
});

async function fetchMovie(query) {
  container.innerText = "";

  try {
    const response = await fetch(`${BASE_URL}s=${query}`);

    if (!response.ok) {
      throw new Error(response.status);
    }

    const data = await response.json();

    renderResults(data.Search);
  } catch (err) {
    console.error(err.message);
  }
}

function renderResults(results) {
  results.forEach((movie) => {
    const singleMovieWrap = document.createElement("div");
    singleMovieWrap.className =
      "flex gap-2 flex-col p-2 shadow-md bg-beige-100";

    const titleElem = document.createElement("h2");
    titleElem.innerText = movie.Title;
    titleElem.className = "text-2xl";

    const poster = document.createElement("img");
    poster.setAttribute("src", movie.Poster);
    poster.setAttribute("alt", movie.Title);
    poster.className = "mb-auto";

    const info = document.createElement("div");
    info.innerHTML = `<span>Year: ${movie.Year}</span> <span>type: ${movie.Type}</span>`;
    info.className = "flex justify-between gap-2";

    const btn = document.createElement("button");
    btn.innerText = "Read more";
    btn.className =
      "px-4 py-2 shadow-sm bg-green-300 text-white cursor-pointer";

    singleMovieWrap.appendChild(titleElem);
    singleMovieWrap.appendChild(poster);
    singleMovieWrap.appendChild(info);
    singleMovieWrap.appendChild(btn);

    container.appendChild(singleMovieWrap);
  });
}
