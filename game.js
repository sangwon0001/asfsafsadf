class Game2048 {
    constructor() {
        this.board = [];
        this.score = 0;
        this.size = 4;
        this.gameBoard = document.getElementById('game-board');
        this.scoreElement = document.getElementById('score');
        this.gameOverElement = document.getElementById('game-over');
        this.finalScoreElement = document.getElementById('final-score');
        
        this.init();
        this.bindEvents();
    }

    init() {
        this.board = Array(this.size).fill().map(() => Array(this.size).fill(0));
        this.score = 0;
        this.updateScore();
        this.addRandomTile();
        this.addRandomTile();
        this.updateDisplay();
    }

    bindEvents() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.getElementById('new-game').addEventListener('click', () => this.reset());
        document.getElementById('restart').addEventListener('click', () => {
            this.gameOverElement.classList.remove('show');
            this.reset();
        });
    }

    reset() {
        this.init();
    }

    addRandomTile() {
        const emptyCells = [];
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.board[i][j] === 0) {
                    emptyCells.push({ x: i, y: j });
                }
            }
        }
        
        if (emptyCells.length > 0) {
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            this.board[randomCell.x][randomCell.y] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    updateDisplay() {
        this.gameBoard.innerHTML = '';
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const tile = document.createElement('div');
                tile.className = 'tile';
                if (this.board[i][j] !== 0) {
                    tile.classList.add(`tile-${this.board[i][j]}`);
                    tile.textContent = this.board[i][j];
                }
                this.gameBoard.appendChild(tile);
            }
        }
    }

    updateScore() {
        this.scoreElement.textContent = this.score;
    }

    handleKeyPress(e) {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            const moved = this.move(e.key);
            if (moved) {
                this.addRandomTile();
                this.updateDisplay();
                if (this.isGameOver()) {
                    this.showGameOver();
                }
            }
        }
    }

    move(direction) {
        const previousBoard = JSON.stringify(this.board);
        
        if (direction === 'ArrowLeft') {
            this.moveLeft();
        } else if (direction === 'ArrowRight') {
            this.moveRight();
        } else if (direction === 'ArrowUp') {
            this.moveUp();
        } else if (direction === 'ArrowDown') {
            this.moveDown();
        }
        
        return JSON.stringify(this.board) !== previousBoard;
    }

    moveLeft() {
        for (let i = 0; i < this.size; i++) {
            const row = this.board[i].filter(val => val !== 0);
            const merged = this.merge(row);
            this.board[i] = merged.concat(Array(this.size - merged.length).fill(0));
        }
    }

    moveRight() {
        for (let i = 0; i < this.size; i++) {
            const row = this.board[i].filter(val => val !== 0);
            const merged = this.merge(row.reverse()).reverse();
            this.board[i] = Array(this.size - merged.length).fill(0).concat(merged);
        }
    }

    moveUp() {
        for (let j = 0; j < this.size; j++) {
            const column = [];
            for (let i = 0; i < this.size; i++) {
                if (this.board[i][j] !== 0) {
                    column.push(this.board[i][j]);
                }
            }
            const merged = this.merge(column);
            for (let i = 0; i < this.size; i++) {
                this.board[i][j] = merged[i] || 0;
            }
        }
    }

    moveDown() {
        for (let j = 0; j < this.size; j++) {
            const column = [];
            for (let i = 0; i < this.size; i++) {
                if (this.board[i][j] !== 0) {
                    column.push(this.board[i][j]);
                }
            }
            const merged = this.merge(column.reverse()).reverse();
            for (let i = 0; i < this.size; i++) {
                this.board[i][j] = merged[this.size - 1 - i] || 0;
            }
        }
    }

    merge(row) {
        const result = [];
        for (let i = 0; i < row.length; i++) {
            if (i < row.length - 1 && row[i] === row[i + 1]) {
                result.push(row[i] * 2);
                this.score += row[i] * 2;
                this.updateScore();
                i++;
            } else {
                result.push(row[i]);
            }
        }
        return result;
    }

    isGameOver() {
        // Check if board is full
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.board[i][j] === 0) {
                    return false;
                }
            }
        }
        
        // Check if any moves are possible
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const current = this.board[i][j];
                if (
                    (i < this.size - 1 && this.board[i + 1][j] === current) ||
                    (j < this.size - 1 && this.board[i][j + 1] === current)
                ) {
                    return false;
                }
            }
        }
        
        return true;
    }

    showGameOver() {
        this.finalScoreElement.textContent = this.score;
        this.gameOverElement.classList.add('show');
    }
}

// Start the game
document.addEventListener('DOMContentLoaded', () => {
    new Game2048();
});