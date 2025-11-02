import Maze from "./models/maze.js"

/**
 * Initialize search type from localStorage or default to "Deep First Search".
 * @type {string}
 */
let searchType = localStorage.getItem("SearchType") || "Deep First Search"

/** Create a new Maze instance with the selected search algorithm */
const maze = new Maze(searchType)

/** Reference to the element displaying the maze title / current search type */
const mazeTitle = document.querySelector("[data-title]")

/** Run the initial maze search and display */
maze.remakeSearch()
mazeTitle.innerHTML = searchType

/**
 * Set up event listeners for search type buttons.
 * When clicked, update the search type, localStorage, and rerun the maze search.
 */
document.querySelectorAll("[data-search]").forEach(btn => {
    btn.addEventListener("click", (e) => {
        searchType = e.target.dataset.search
        mazeTitle.innerHTML = searchType
        localStorage.setItem("SearchType", searchType)

        maze.setSearchType(searchType)
        maze.clearIntervals()
        maze.remakeSearch()
    })
})
