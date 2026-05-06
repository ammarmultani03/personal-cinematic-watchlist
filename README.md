# 🎬 CineTrack

CineTrack is a lightweight, responsive web application built with Vanilla JavaScript that allows users to search for real movie data and build a personalized watchlist. It leverages the OMDb API to fetch official movie posters, genres, and ratings dynamically.

## ✨ Features

- **Real-Time Data Fetching:** Integrates with the OMDb API to pull accurate movie details (Poster, Title, Genre, IMDb Rating) using asynchronous JavaScript (`fetch`, `async/await`).
- **Persistent Data:** Utilizes browser `localStorage` to save your watchlist, ensuring your data remains intact even after refreshing or closing the tab.
- **Dynamic UI Rendering:** Employs modern DOM manipulation and ES6+ array methods (`.map()`, `.filter()`) to instantly update the user interface without page reloads.
- **Responsive Design:** Built with a mobile-first mindset using CSS Flexbox, Grid, and Media Queries, ensuring a seamless experience across desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **API:** [OMDb API](http://www.omdbapi.com/)
- **Architecture:** Client-side rendering, One-way data flow (Action → State → Save → Render)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites
You will need a free API key from the OMDb API.
1. Go to [OMDb API](http://www.omdbapi.com/apikey.aspx)
2. Generate a free API key.

### Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/CineTrack.git](https://github.com/your-username/CineTrack.git)
