# Maze Search Visualizer

A web-based interactive visualization of common maze-solving algorithms. Users can create walls, watch the exploration process, and see the solution path in real-time. This project is perfect for learning search algorithms and understanding their behavior visually.

---

## Table of Contents

* [Features](#features)
* [How It Works](#how-it-works)
* [Project Structure](#project-structure)
* [Technologies](#technologies)

---

## Features

* Interactive maze grid with clickable cells to add or remove walls.
* Multiple search algorithms supported:

  * Depth-First Search (DFS)
  * Breadth-First Search (BFS)
  * Greedy Best First Search
  * A* Search
* Visual representation of:

  * Explored cells (`visited`)
  * Solution path (`solution`)
  * Start and goal cells
* Smooth animation of exploration and solution.
* Fully modular ES6 code using `Maze`, `MazeNode`, `Vector2`, and frontier models.

---

## How It Works

### Maze Representation

* The maze is stored as a 2D array of booleans (`true` = wall, `false` = empty).
* Each cell is represented as a `Vector2` object with `row` and `col`.
* Start and goal positions are also `Vector2` objects.

### Node and Frontier

* Each search node is a `MazeNode` containing:

  * `_state` (position in the maze)
  * `_parent` (the node it came from)
  * `_action` (direction moved)
  * `_traveled` (steps from start)
* Frontiers manage nodes to explore:

  * `StackFrontier` for DFS (LIFO)
  * `QueueFrontier` for BFS (FIFO)

### Search Algorithms

1. **Depth-First Search (DFS)**

   * Explores as far as possible along each branch before backtracking.
   * Uses a stack to track nodes.
   * Can get “stuck” in deep paths if the maze is large.

2. **Breadth-First Search (BFS)**

   * Explores all neighbors at the current depth before going deeper.
   * Uses a queue to track nodes.
   * Guarantees the shortest path in an unweighted maze.

3. **Greedy Best First Search**

   * Chooses the next node closest to the goal using Manhattan distance.
   * Fast, but may not always produce the shortest path.

4. **A* Search**

   * Combines the Manhattan distance (heuristic) with the path cost (`_traveled`).
   * Guarantees the shortest path in an unweighted maze.

### Visualization

* Explored cells are highlighted as the algorithm runs.
* After exploration, the solution path is animated from start to goal.
* Users can toggle walls mid-animation; the search automatically recalculates.

---

## Project Structure

```
maze-search-visualizer/
│
├─ index.html            # Main HTML file
├─ style.css             # Styles for maze, cells, and buttons
├─ index.js              # Entry point script
└─ models/
   ├─ maze.js            # Maze logic and visualization
   ├─ mazeNode.js        # MazeNode class representing search nodes
   ├─ vector2.js         # Vector2 class representing 2D coordinates
   └─ frontier.js        # Frontier classes
```

---

## Technologies

* HTML5 & CSS3
* JavaScript (ES6 Modules)
* Local Storage for saving the last used search algorithm
* DOM manipulation for interactive visualization
