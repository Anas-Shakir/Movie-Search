const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const result = document.getElementById("result");
let isDark = false;
const changeMode = document.getElementById("changeView");

const API_KEY = "379e6092";
//379e6092

// Trimming and refining the input movie name
searchBtn.addEventListener("click", () => {
    const movieName = searchInput.value.trim();
    if (movieName === "") {
        result.innerHTML = "<p>Please enter a movie name!</p>";
        return;
    }
    fetchmovie(movieName);
});

// Fatching Data
function fetchmovie(name) {
    fetch(`http://www.omdbapi.com/?t=${name}&apikey=${API_KEY}`)
    .then(response => response.json())
    .then(data => {
        if (data.Response === "True") {
            result.innerHTML = `
              <div class="movie-card">
                <img src="${data.Poster}" alt="Movie Poster">
                <h2>${data.Title} (${data.Year})</h2>
                <p><b>⭐ Rating:</b> ${data.imdbRating}</p>
                <p><b>Plot:</b> ${data.Plot}</p>
              </div>
              `;
        }
        // If movie is not found then data.Response = False and print the following
        else {
            result.innerHTML = `<p>Movie not found!</p>`;
        }
    })
    .catch(() => {
        result.innerHTML = "<p>Something went wrong. Please try again!</p>";
    });
}

changeMode.addEventListener("click", () => {
    const movie_name = document.querySelector(".movie-card");
    if (!isDark){
        document.body.style.backgroundColor = "black";
        document.querySelector(".container h1").style.color = "white";
        document.getElementById("changeView").innerHTML = "Light Mode";
        if (movie_name) {
            movie_name.style.boxShadow =  "0 10px 20px rgba(0, 0, 0, 0.2)";
        }
        isDark = true;
        return;
    }
    else {
        document.body.style.backgroundColor = "white";
        document.querySelector(".container h1").style.color = "black";
        document.getElementById("changeView").innerHTML = "Dark Mode";
        if (movie_name) {
            movie_name.style.boxShadow =  "0 10px 20px rgba(255, 246, 246, 1)";
        }
        isDark = false;
        return;
    }
})



