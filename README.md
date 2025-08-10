# 🎵 Spotify Clone 🎧 (March 2024)

A feature-rich, frontend clone of the Spotify web player built with vanilla **HTML**, **CSS**, and **JavaScript**. This project demonstrates a complete range of modern frontend development techniques, from dynamic data handling to a polished, responsive user interface.

It features a fully functional music player that loads albums and songs from local JSON data, complete with advanced controls like shuffle, repeat, and real-time search.

---
## ✨ Inspired By and Enhanced

The initial foundation and UI of this project were inspired by the "Code with Harry" tutorial. This project significantly builds upon that base by refactoring core components and adding numerous advanced features to create a more robust and professional application.

### Major Enhancements and Features Added:
* **Robust Data Architecture:** Replaced the original method of scraping folder contents with a scalable and reliable system using `playlists.json` and individual `info.json` manifest files for each playlist.
* **Full Multi-Song Playlist Functionality:** Implemented the ability for each album to contain a full list of songs, all of which are playable and navigable.
* **Advanced Player Controls:** Added fully functional **Shuffle** and **Repeat** modes to the music player.
* **Real-time Search:** Built a functional search bar to instantly filter playlists by name.
* **Professional UI/UX Polish:**
    * Visual highlighting of the currently active album card.
    * A clean, professional dropdown menu for the user profile section.
    * Smooth CSS transitions on interactive elements for a fluid user experience.
    * Graceful handling of the "empty search results" state.
* **Separate Login Page:** Designed and built a complete, professional, and responsive `login.html` page, ready for future backend integration.

---
## 🚀 Features

* **Full Playback Controls** ⏯️: Play, pause, next, previous, a draggable seekbar, and volume control.
* **Dynamic Playlist Loading** 💿: All albums and their complete tracklists are loaded dynamically from JSON data.
* **Shuffle & Repeat** 🔀: Toggle shuffle mode to randomize the current playlist or cycle through repeat modes (off, repeat all, repeat one).
* **Live Search/Filter** 🔍: Instantly find playlists by typing in the search bar.
* **Responsive Design** 📱: A clean, modern interface that is fully functional on both desktop and mobile screen sizes.

---
## 🧰 Tech Stack

* **HTML5**
* **CSS3** (with Flexbox and Grid)
* **JavaScript (ES6+)** (including `async/await` and `fetch` API)

---
## 💻 Getting Started

To view and run the application locally:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/rahilkotwal02/spotify-clone-js.git
    ```

2.  **Navigate to the project folder:**
    ```bash
    cd spotify-clone-js
    ```

3.  **Run with a Live Server:**
    For the best experience (to ensure the `fetch` API works correctly), it's recommended to run this project using a local server. The easiest way is with the **Live Server** extension in Visual Studio Code.
    * Right-click on the `index.html` file.
    * Select "Open with Live Server".

---
## 📁 Folder Structure

```plaintext
spotify-clone/
├── index.html
├── login.html
├── css/
│   ├── style.css
│   ├── utility.css
│   └── login.css
├── js/
│   └── script.js
├── songs/
│   ├── playlists.json
│   └── [playlist_folders]/
│       ├── cover.jpg
│       ├── info.json
│       └── song.mp3
└── img/
    ├── (various svg and image files)
```