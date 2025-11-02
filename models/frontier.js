/**
 * DefaultFrontier
 * 
 * Base class representing a generic frontier used in search algorithms.
 * It maintains the order of node exploration.
 */
class DefaultFrontier {

    /**
     * Internal list of nodes currently in the frontier.
     * @type {Array<MazeNode>}
     */
    #frontier

    constructor() {
        this.#frontier = []
    }

    /**
     * Adds a node to the frontier.
     * @param {MazeNode} node - Node to be added.
     */
    add(node) {
        if (!node) {
            throw new Error("Cannot add undefined or null node to the frontier.")
        }
        this.#frontier.push(node)
    }

    /**
     * Checks whether a given state already exists in the frontier.
     * @param {*} state - The state to check for.
     * @returns {boolean} True if the state exists, otherwise false.
     */
    containsState(state) {
        return this.#frontier.some(node => node._state.equals(state))
    }

    /**
     * Returns whether the frontier is empty.
     * @returns {boolean}
     */
    isEmpty() {
        return this.#frontier.length === 0
    }

    /**
     * Clears all nodes from the frontier.
     */
    clear() {
        this.#frontier = []
    }

    /**
     * Returns the current list of nodes in the frontier.
     * @readonly
     * @returns {Array<MazeNode>}
     */
    get _frontier() {
        return this.#frontier
    }

    /**
     * Sorts the frontier based on Manhattan distance to the goal.
     * @param {{row: number, col: number}} goal - The goal position.
     */
    manhattanSort(goal) {
        this.#frontier.sort(
            (a, b) => this.manhattanDistance(a._state, goal) - this.manhattanDistance(b._state, goal)
        )
    }

    /**
     * Sorts the frontier based on a greedy heuristic (Manhattan + path cost).
     * @param {{row: number, col: number}} goal - The goal position.
     */
    greedySort(goal) {
        this.#frontier.sort(
            (a, b) => this.greedyDistance(a, goal) - this.greedyDistance(b, goal)
        )
    }

    /**
     * Calculates the Manhattan distance between a position and the goal.
     * @param {{row: number, col: number}} position - Current position.
     * @param {{row: number, col: number}} goal - Goal position.
     * @returns {number} The Manhattan distance.
     */
    manhattanDistance(position, goal) {
        return Math.abs(position.row - goal.row) + Math.abs(position.col - goal.col)
    }

    /**
     * Calculates a greedy heuristic combining Manhattan distance and path cost.
     * @param {MazeNode} node - Current node.
     * @param {{row: number, col: number}} goal - Goal position.
     * @returns {number} The heuristic value.
     */
    greedyDistance(node, goal) {
        return this.manhattanDistance(node._state, goal) + node._traveled + 1
    }
}

/**
 * StackFrontier
 * 
 * Frontier implementation for Depth-First Search (DFS).
 * Removes nodes in a last-in, first-out (LIFO) order.
 */
class StackFrontier extends DefaultFrontier {
    
    /**
     * Removes and returns the most recently added node.
     * @throws {Error} If the frontier is empty.
     * @returns {MazeNode} The removed node.
     */
    remove() {
        if (this.isEmpty()) {
            throw new Error("Cannot remove from an empty StackFrontier.")
        }
        return this._frontier.pop()
    }
}

/**
 * QueueFrontier
 * 
 * Frontier implementation for Breadth-First Search (BFS).
 * Removes nodes in a first-in, first-out (FIFO) order.
 */
class QueueFrontier extends DefaultFrontier {
    
    /**
     * Removes and returns the earliest added node.
     * @throws {Error} If the frontier is empty.
     * @returns {MazeNode} The removed node.
     */
    remove() {
        if (this.isEmpty()) {
            throw new Error("Cannot remove from an empty QueueFrontier.")
        }
        return this._frontier.shift()
    }
}

export { StackFrontier, QueueFrontier }