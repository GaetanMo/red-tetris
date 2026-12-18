import { BOARD_WIDTH, BOARD_HEIGHT } from '../../../shared/constants'
import type { PieceType } from '../../../shared/pieces'
import { getCells, type Piece, type Position } from './piece'

// On accède à une case avec board[y][x] : y est la ligne, avec 0 en haut ; x est la colonne, avec 0 à gauche. Donc board[19] est la ligne du bas.

export type Cell = 0 | PieceType | 'penalty'   // vide, couleur d'une pièce, ou pénalité
export type Board = Cell[][]

export const createBoard = (): Board => Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(0))

export const spectrum = (board: Board): number[] => {
	const result: number[] = []
	for (let x = 0; x < BOARD_WIDTH; x++) {
		let height = 0
		for (let y = 0; y < BOARD_HEIGHT; y++) {
			if (board[y][x] !== 0) {
				height = BOARD_HEIGHT - y
				break
			}
		}
		result.push(height)
	}
	return result
}

export const clearLines = (board: Board): { board: Board; cleared: number } => {
	const isPenalty = (row: Cell[]) => row[0] === 'penalty'
	const hasEmpty = (row: Cell[]) => row.some(cell => cell === 0)

	// 1. On garde les lignes incomplètes et les lignes de pénalité (indestructibles)
	const remaining = board.filter(row => hasEmpty(row) || isPenalty(row))

	// 2. Le nombre de lignes supprimées
	const cleared = BOARD_HEIGHT - remaining.length

	// 3. Autant de lignes vides que de lignes supprimées
	const empty: Board = Array.from({ length: cleared }, () => Array(BOARD_WIDTH).fill(0))

	// 4. Lignes vides en haut, puis les lignes conservées (elles « descendent » toutes seules)
	return { board: [...empty, ...remaining], cleared }
}

export const addPenaltyLines = (board: Board, n: number): Board => {
	const count = Math.min(Math.max(n, 0), BOARD_HEIGHT)
	const penaltyRows: Board = Array.from({ length: count }, () => Array(BOARD_WIDTH).fill('penalty'))
	return [...board.slice(count), ...penaltyRows]
}

// Vrai si la pièce sort du plateau ou chevauche un bloc déjà posé
export const collides = (board: Board, piece: Piece): boolean => {
	const cells: Position[] = getCells(piece)     // les 4 cases, en coordonnées du plateau

	for (const cell of cells) {
		const outLeft = cell.x < 0
		const outRight = cell.x >= BOARD_WIDTH
		const outBottom = cell.y >= BOARD_HEIGHT
		if (outLeft || outRight || outBottom) return true

		const aboveBoard = cell.y < 0
		if (!aboveBoard && board[cell.y][cell.x] !== 0) return true
	}
	return false
}


// Renvoie un nouveau plateau avec la pièce « figee » dedans
export const merge = (board: Board, piece: Piece): Board => {
	const result: Board = board.map(row => [...row])    // 1. copie de chaque ligne

	for (const cell of getCells(piece)) {               // 2. pour chacune des 4 cases
		if (cell.y >= 0) {                              // 3. on ignore ce qui dépasse en haut
			result[cell.y][cell.x] = piece.type         // 4. on écrit dans la COPIE
		}
	}
	return result
}
