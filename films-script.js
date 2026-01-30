const parasm = new URLSearchParams(window.location.search);

const conr2 = document.querySelector(".conr2");
const mconr = document.querySelector(".mconr2");
const movieId = parasm.get("id");
const back = document.querySelector(".back");

axios
  .get(`https://www.omdbapi.com/?i=${movieId}&apikey=60236900`)
  .then((res) => {
    console.log(res.data);
  });

axios
  .get(`https://www.omdbapi.com/?i=${movieId}&apikey=60236900`)
  .then((res) => {
    const movie = res.data;

    conr2.innerHTML = `
      <div class="mconr1">
        <img src="${movie.Poster}" />
      </div>

      <div class="mconr2">
        <h1 class="name">Name: ${movie.Title}</h1>
        <p class="type">Type: ${movie.Genre}</p>
        <p class="time">Time: ${movie.Runtime}</p>
        <p class="actors">Actors: ${movie.Actors}</p>
        <p class="lating">Rating: ${movie.imdbRating} 🌟</p>
        <p class="language">Language: ${movie.Language}</p>
      </div>`;
  });

back.addEventListener("click", (e) => {
  window.location.href = `./index.html`
});