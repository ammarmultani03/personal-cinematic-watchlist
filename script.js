// --- 1. DOM ELEMENTS ---
const titleInput = document.querySelector("#title");
// (You don't need genreInput and ratingInput anymore since the API gets them!)
const addBtn = document.querySelector("#add-btn");
const movieContainer = document.querySelector("#movie-container");

// FIX 1: Just the key itself
const API_KEY = "c00792ae";

// --- 2. STATE (DATA) ---
const watchlist = [];

// --- 3. CORE FUNCTIONS ---
const renderMovies = () => {
  movieContainer.innerHTML = "";

  const movieCards = watchlist
    .map((movie) => {
      return `
    <div class="movie-card">
        <img src="${movie.poster}" alt="${movie.title}" style="width:100%; border-radius:5px;">
        <h3>${movie.title}</h3>
        <p><strong>Genre:</strong> ${movie.genre}</p>
        <p><strong>Rating:</strong> ⭐ ${movie.rating}/10</p>
        <button class="delete-btn" onclick="deleteMovie(${movie.id})">Remove</button>
    </div>
`;
    })
    .join("");

  movieContainer.innerHTML = movieCards;
};

const saveToLocalStorage = () => {
  localStorage.setItem("myWatchlist", JSON.stringify(watchlist));
};

const loadFromLocalStorage = () => {
  const savedData = localStorage.getItem("myWatchlist");
  if (savedData) {
    const parsedData = JSON.parse(savedData);
    watchlist.push(...parsedData);
    renderMovies();
  }
};

// --- 4. EVENT HANDLERS ---
addBtn.addEventListener("click", async () => {
  const movieName = titleInput.value.trim();

  if (!movieName) {
    alert("Enter a movie title first!");
    return;
  }

  try {
    addBtn.innerText = "Searching...";

    // FIX 2: Properly injecting the variable
    const response = await fetch(
      `https://www.omdbapi.com/?t=${movieName}&apikey=${API_KEY}`,
    );
    const data = await response.json();

    if (data.Response === "False") {
      alert("Movie not found! Try another name.");
      addBtn.innerText = "Add Movie";
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: data.Title,
      genre: data.Genre,
      rating: data.imdbRating,
      poster: data.Poster,
    };

    watchlist.push(newMovie);
    saveToLocalStorage();
    renderMovies();

    titleInput.value = "";
    addBtn.innerText = "Add Movie";
  } catch (error) {
    console.error("API Error:", error);
    alert("Failed to fetch movie data.");
    addBtn.innerText = "Add Movie";
  }
}); // FIX 3: Removed the duplicate leftover code below here

// Delete Movie Logic
window.deleteMovie = (id) => {
  const updatedList = watchlist.filter((movie) => movie.id !== id);

  watchlist.length = 0;
  watchlist.push(...updatedList);

  saveToLocalStorage();
  renderMovies();
};

// --- 5. INITIALIZE ---
loadFromLocalStorage();
