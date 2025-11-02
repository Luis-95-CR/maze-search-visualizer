/**
 * MazeNode
 * 
 * Represents a node in the maze search tree.
 * Each node stores its state, parent, action taken to reach it, 
 * and the total path cost (number of steps from the start).
 */
class MazeNode {
    #state
    #parent
    #action
    #traveled

    /**
     * Creates a new MazeNode.
     * @param {Vector2} state - The position or state of the node.
     * @param {MazeNode|null} parent - The parent node (null if root).
     * @param {string|null} action - The action taken to reach this node from its parent.
     */
    constructor(state, parent, action) {
        this.#state = state
        this.#parent = parent
        this.#action = action
        this.#traveled = parent ? parent._traveled + 1 : 0
    }

    /** Returns the current state of the node. */
    get _state() {
        return this.#state
    }

    /** Returns the parent node. */
    get _parent() {
        return this.#parent
    }

    /** Returns the action taken from the parent to this node. */
    get _action() {
        return this.#action
    }

    /** Returns the number of steps taken from the start node to reach this node. */
    get _traveled() {
        return this.#traveled
    }
}

export default MazeNode
