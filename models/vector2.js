/**
 * Vector2
 * 
 * Represents a 2D coordinate or position (row, column) in a grid or matrix.
 * Provides basic comparison and identification utilities.
 */
export default class Vector2 {
    #row
    #col
    
    /**
     * Creates a new 2D vector.
     * @param {{row: number, col: number}} param0 - The row and column values.
     */
    constructor({ row, col }) {
        this.#row = row
        this.#col = col
    }

    /**
     * Returns the row value of the vector.
     * @returns {number}
     */
    get row() {
        return this.#row
    }

    /**
     * Returns the column value of the vector.
     * @returns {number}
     */
    get col() {
        return this.#col
    }

    /**
     * Returns a unique identifier for this vector in the format "row-col".
     * @returns {string}
     */
    get id() {
        return `${this.#row}-${this.#col}`
    }

    /**
     * Checks if another vector is equal to this one.
     * @param {Vector2} vector - The vector to compare against.
     * @returns {boolean} True if both vectors have the same row and column, otherwise false.
     */
    equals(vector) {
        if (!(vector instanceof Vector2)) {
            throw new Error("Comparison must be made with another Vector2 instance.")
        }
        return this.#row === vector.row && this.#col === vector.col
    }
}
