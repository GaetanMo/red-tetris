import { BOARD_WIDTH, BOARD_HEIGHT } from '../../../shared/constants'
import type { PieceType } from '../../../shared/pieces'
import { TETROMINOES, Shape} from './tetrominoes'

export type Piece = { type: PieceType; shape: Shape; x: number; y: number }
export type Position = { x: number; y: number }

export const createPiece = (type: PieceType): Piece => ({ 
	type,
	shape: TETROMINOES[type],
	x: Math.floor((BOARD_WIDTH - TETROMINOES[type][0].length) / 2), y: 0,})

export const move = (piece: Piece, dx: number, dy: number): Piece => ({
	...piece, // cree un nouvel objet vide puis le rempli avec toutes les propriete de piece
	x: piece.x + dx,
	y: piece.y + dy,
})

export const rotateShape = (shape: Shape): Shape =>
	shape.map((row, y) => row.map((_, x) => shape[shape.length - 1 - x][y]))

// Tourne la pièce, sans vérifier les collisions
export const rotate = (piece: Piece): Piece => ({ ...piece, shape: rotateShape(piece.shape) }) // cree une nouvelle piece avec les propriete de l'ancienne, mais on redefini shape

// Les coordonnées réelles, sur le plateau, des 4 blocs de la pièce
export const getCells = (piece: Piece): Position[] => {
	const result: Position[] = []
	for (let y = 0; y < piece.shape.length; y++) {
		for (let x = 0; x < piece.shape[y].length; x++) {
			if (piece.shape[y][x] === 1) {
				result.push({ x: piece.x + x, y: piece.y + y })
			}
		}
	}
	return result
}