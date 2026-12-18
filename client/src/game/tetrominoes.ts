import type { PieceType } from '../../../shared/pieces'

// Une forme est une petite grille : 1 = bloc, 0 = vide.
// La pièce tourne autour du centre de sa grille (rotation SRS officielle),
// d'où les lignes vides : I en 4x4, O en 2x2, les autres en 3x3.
export type Shape = number[][]

// Positions de départ officielles des 7 tétriminos
export const TETROMINOES: Record<PieceType, Shape> = {
	I: [
		[0, 0, 0, 0],
		[1, 1, 1, 1],
		[0, 0, 0, 0],
		[0, 0, 0, 0],
	],
	O: [
		[1, 1],
		[1, 1],
	],
	T: [
		[0, 1, 0],
		[1, 1, 1],
		[0, 0, 0],
	],
	S: [
		[0, 1, 1],
		[1, 1, 0],
		[0, 0, 0],
	],
	Z: [
		[1, 1, 0],
		[0, 1, 1],
		[0, 0, 0],
	],
	J: [
		[1, 0, 0],
		[1, 1, 1],
		[0, 0, 0],
	],
	L: [
		[0, 0, 1],
		[1, 1, 1],
		[0, 0, 0],
	],
}
