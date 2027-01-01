<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { Button } from '$lib/components/ui/button';
	import { Badge } from '$lib/components/ui/badge';
	import { themeState, type GameTheme } from '$lib/state/theme.svelte';
	import { retroSynth } from '$lib/audio/synth';
	import GooglePlayBadge from '$lib/components/GooglePlayBadge.svelte';
	import PlayIcon from '@lucide/svelte/icons/play';
	import RotateCwIcon from '@lucide/svelte/icons/rotate-cw';
	import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import Volume2Icon from '@lucide/svelte/icons/volume-2';
	import VolumeXIcon from '@lucide/svelte/icons/volume-x';
	import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw';
	import SparklesIcon from '@lucide/svelte/icons/sparkles';

	const COLS = 10;
	const ROWS = 20;
	const CELL = 20;
	const GOAL_LINES = 4;

	type PieceType = 1 | 2 | 3 | 4 | 5 | 6 | 7;

	const SHAPES: Record<PieceType, number[][][]> = {
		1: [
			[
				[0, 0, 0, 0],
				[1, 1, 1, 1],
				[0, 0, 0, 0],
				[0, 0, 0, 0]
			],
			[
				[0, 0, 1, 0],
				[0, 0, 1, 0],
				[0, 0, 1, 0],
				[0, 0, 1, 0]
			]
		],
		2: [
			[
				[2, 2],
				[2, 2]
			]
		],
		3: [
			[
				[0, 3, 0],
				[3, 3, 3],
				[0, 0, 0]
			],
			[
				[0, 3, 0],
				[0, 3, 3],
				[0, 3, 0]
			],
			[
				[0, 0, 0],
				[3, 3, 3],
				[0, 3, 0]
			],
			[
				[0, 3, 0],
				[3, 3, 0],
				[0, 3, 0]
			]
		],
		4: [
			[
				[0, 4, 4],
				[4, 4, 0],
				[0, 0, 0]
			],
			[
				[0, 4, 0],
				[0, 4, 4],
				[0, 0, 4]
			]
		],
		5: [
			[
				[5, 5, 0],
				[0, 5, 5],
				[0, 0, 0]
			],
			[
				[0, 0, 5],
				[0, 5, 5],
				[0, 5, 0]
			]
		],
		6: [
			[
				[6, 0, 0],
				[6, 6, 6],
				[0, 0, 0]
			],
			[
				[0, 6, 6],
				[0, 6, 0],
				[0, 6, 0]
			],
			[
				[0, 0, 0],
				[6, 6, 6],
				[0, 0, 6]
			],
			[
				[0, 6, 0],
				[0, 6, 0],
				[6, 6, 0]
			]
		],
		7: [
			[
				[0, 0, 7],
				[7, 7, 7],
				[0, 0, 0]
			],
			[
				[0, 7, 0],
				[0, 7, 0],
				[0, 7, 7]
			],
			[
				[0, 0, 0],
				[7, 7, 7],
				[7, 0, 0]
			],
			[
				[7, 7, 0],
				[0, 7, 0],
				[0, 7, 0]
			]
		]
	};

	const PALETTES: Record<
		GameTheme,
		{
			bg: string;
			grid: string;
			ghost: string;
			flash: string;
			colors: Record<PieceType, string>;
		}
	> = {
		classic: {
			bg: '#090d16',
			grid: 'rgba(148, 163, 184, 0.08)',
			ghost: 'rgba(255, 179, 0, 0.22)',
			flash: '#ffffff',
			colors: {
				1: '#38bdf8',
				2: '#facc15',
				3: '#f472b6',
				4: '#4ade80',
				5: '#fb7185',
				6: '#60a5fa',
				7: '#fb923c'
			}
		},
		brick: {
			bg: '#9ead72',
			grid: 'rgba(24, 34, 13, 0.13)',
			ghost: 'rgba(24, 34, 13, 0.18)',
			flash: '#d7e2b2',
			colors: {
				1: '#1a240e',
				2: '#1a240e',
				3: '#1a240e',
				4: '#1a240e',
				5: '#1a240e',
				6: '#1a240e',
				7: '#1a240e'
			}
		},
		modern: {
			bg: '#070614',
			grid: 'rgba(139, 92, 246, 0.12)',
			ghost: 'rgba(34, 211, 238, 0.25)',
			flash: '#22d3ee',
			colors: {
				1: '#22d3ee',
				2: '#fde047',
				3: '#c084fc',
				4: '#34d399',
				5: '#fb7185',
				6: '#60a5fa',
				7: '#fb923c'
			}
		}
	};

	let canvasEl: HTMLCanvasElement | null = null;
	let nextCanvasEl: HTMLCanvasElement | null = null;

	const attachBoardCanvas: Attachment<HTMLCanvasElement> = (node) => {
		canvasEl = node;
		spawnPiece();
		rafId = requestAnimationFrame(loop);
		return () => {
			if (rafId) cancelAnimationFrame(rafId);
			canvasEl = null;
		};
	};

	const attachNextCanvas: Attachment<HTMLCanvasElement> = (node) => {
		nextCanvasEl = node;
		drawNext();
		return () => {
			nextCanvasEl = null;
		};
	};

	let mode = $state<'attract' | 'playing' | 'won' | 'gameover'>('attract');
	let score = $state(0);
	let lines = $state(0);
	let bestScore = $state(0);
	let soundOn = $state(true);

	let board: number[][] = createEmptyBoard();
	let activePiece = { type: 1 as PieceType, rot: 0, x: 3, y: 0 };
	let nextType: PieceType = randomType();
	let flashRows: number[] = [];
	let flashTimer = 0;

	let dropAccum = 0;
	let aiAccum = 0;
	let lastTime = 0;
	let rafId = 0;
	let aiTarget: { x: number; rot: number } | null = null;

	function createEmptyBoard(): number[][] {
		return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
	}

	function randomType(): PieceType {
		return (Math.floor(Math.random() * 7) + 1) as PieceType;
	}

	function getMatrix(type: PieceType, rot: number): number[][] {
		const states = SHAPES[type];
		return states[rot % states.length];
	}

	function collides(type: PieceType, rot: number, px: number, py: number, grid = board): boolean {
		const mat = getMatrix(type, rot);
		for (let r = 0; r < mat.length; r++) {
			for (let c = 0; c < mat[r].length; c++) {
				if (!mat[r][c]) continue;
				const nx = px + c;
				const ny = py + r;
				if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
				if (ny >= 0 && grid[ny][nx] !== 0) return true;
			}
		}
		return false;
	}

	function computeAiTarget() {
		let bestVal = -Infinity;
		let best = { x: activePiece.x, rot: activePiece.rot };
		const states = SHAPES[activePiece.type].length;

		for (let rot = 0; rot < states; rot++) {
			for (let x = -2; x < COLS + 2; x++) {
				if (collides(activePiece.type, rot, x, activePiece.y)) continue;
				let y = activePiece.y;
				while (!collides(activePiece.type, rot, x, y + 1)) y++;

				const copy = board.map((row) => [...row]);
				const mat = getMatrix(activePiece.type, rot);
				for (let r = 0; r < mat.length; r++) {
					for (let c = 0; c < mat[r].length; c++) {
						if (mat[r][c] && y + r >= 0 && y + r < ROWS) {
							copy[y + r][x + c] = activePiece.type;
						}
					}
				}

				let cleared = 0;
				let holes = 0;
				let aggHeight = 0;
				for (let r = 0; r < ROWS; r++) {
					if (copy[r].every((v) => v !== 0)) cleared++;
				}
				for (let c = 0; c < COLS; c++) {
					let seen = false;
					for (let r = 0; r < ROWS; r++) {
						if (copy[r][c] !== 0) {
							if (!seen) {
								aggHeight += ROWS - r;
								seen = true;
							}
						} else if (seen) {
							holes++;
						}
					}
				}

				const val = cleared * 120 - holes * 18 - aggHeight * 2.2 + y * 0.5;
				if (val > bestVal) {
					bestVal = val;
					best = { x, rot };
				}
			}
		}
		aiTarget = best;
	}

	function spawnPiece() {
		activePiece = {
			type: nextType,
			rot: 0,
			x: 3,
			y: 0
		};
		nextType = randomType();
		aiTarget = null;

		if (collides(activePiece.type, activePiece.rot, activePiece.x, activePiece.y)) {
			if (mode === 'attract') {
				board = createEmptyBoard();
				score = 0;
				lines = 0;
			} else {
				mode = 'gameover';
				if (soundOn) retroSynth.playSfx('gameOver');
			}
		} else if (mode === 'attract') {
			computeAiTarget();
		}
		drawNext();
	}

	function lockPiece() {
		const mat = getMatrix(activePiece.type, activePiece.rot);
		for (let r = 0; r < mat.length; r++) {
			for (let c = 0; c < mat[r].length; c++) {
				if (mat[r][c] && activePiece.y + r >= 0 && activePiece.y + r < ROWS) {
					board[activePiece.y + r][activePiece.x + c] = activePiece.type;
				}
			}
		}

		const fullRows: number[] = [];
		for (let r = 0; r < ROWS; r++) {
			if (board[r].every((v) => v !== 0)) {
				fullRows.push(r);
			}
		}

		if (fullRows.length > 0) {
			flashRows = fullRows;
			flashTimer = 140;
			const pts = [0, 40, 100, 300, 1200][fullRows.length] ?? 1200;
			score += pts;
			lines += fullRows.length;
			if (mode === 'playing') {
				if (score > bestScore) bestScore = score;
				if (soundOn) {
					retroSynth.playSfx(fullRows.length >= 4 ? 'quadClear' : 'lineClear');
				}
			}
		} else {
			if (mode === 'playing' && soundOn) retroSynth.playSfx('lock');
			spawnPiece();
		}
	}

	function finishLineClear() {
		const remaining = board.filter((_, idx) => !flashRows.includes(idx));
		while (remaining.length < ROWS) {
			remaining.unshift(Array(COLS).fill(0));
		}
		board = remaining;
		flashRows = [];

		if (mode === 'playing' && lines >= GOAL_LINES) {
			mode = 'won';
			if (soundOn) retroSynth.playSfx('levelUp');
			return;
		}
		spawnPiece();
	}

	export function startPlaying() {
		board = createEmptyBoard();
		score = 0;
		lines = 0;
		flashRows = [];
		flashTimer = 0;
		mode = 'playing';
		nextType = randomType();
		spawnPiece();
		if (soundOn) retroSynth.playSfx('rotate');
	}

	function ensurePlaying() {
		if (mode !== 'playing') {
			startPlaying();
		}
	}

	function move(dx: number) {
		ensurePlaying();
		if (!collides(activePiece.type, activePiece.rot, activePiece.x + dx, activePiece.y)) {
			activePiece.x += dx;
			if (soundOn) retroSynth.playSfx('move');
		}
	}

	function rotate() {
		ensurePlaying();
		const nextRot = (activePiece.rot + 1) % SHAPES[activePiece.type].length;
		const kicks = [0, -1, 1, -2, 2];
		for (const k of kicks) {
			if (!collides(activePiece.type, nextRot, activePiece.x + k, activePiece.y)) {
				activePiece.rot = nextRot;
				activePiece.x += k;
				if (soundOn) retroSynth.playSfx('rotate');
				return;
			}
		}
	}

	function softDrop() {
		ensurePlaying();
		if (!collides(activePiece.type, activePiece.rot, activePiece.x, activePiece.y + 1)) {
			activePiece.y += 1;
			score += 1;
			if (score > bestScore) bestScore = score;
		} else {
			lockPiece();
		}
	}

	function hardDrop() {
		ensurePlaying();
		let dist = 0;
		while (!collides(activePiece.type, activePiece.rot, activePiece.x, activePiece.y + 1)) {
			activePiece.y += 1;
			dist += 1;
		}
		score += dist * 2;
		if (score > bestScore) bestScore = score;
		if (soundOn) retroSynth.playSfx('drop');
		lockPiece();
	}

	function toggleSound() {
		soundOn = !soundOn;
		retroSynth.muted = !soundOn;
		if (soundOn) retroSynth.playSfx('move');
	}

	function handleKeydown(e: KeyboardEvent) {
		if (mode !== 'playing') return;
		const tag = (e.target as HTMLElement | null)?.tagName;
		if (tag === 'INPUT' || tag === 'TEXTAREA') return;

		switch (e.key) {
			case 'ArrowLeft':
			case 'a':
			case 'A':
				e.preventDefault();
				move(-1);
				break;
			case 'ArrowRight':
			case 'd':
			case 'D':
				e.preventDefault();
				move(1);
				break;
			case 'ArrowDown':
			case 's':
			case 'S':
				e.preventDefault();
				softDrop();
				break;
			case 'ArrowUp':
			case 'w':
			case 'W':
			case 'x':
			case 'X':
				e.preventDefault();
				rotate();
				break;
			case ' ':
				e.preventDefault();
				hardDrop();
				break;
		}
	}

	function drawCell(
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		size: number,
		color: string,
		theme: GameTheme,
		isGhost = false
	) {
		const px = x * size;
		const py = y * size;

		if (theme === 'brick') {
			ctx.strokeStyle = isGhost ? 'rgba(24,34,13,0.28)' : color;
			ctx.lineWidth = 1.5;
			ctx.strokeRect(px + 2, py + 2, size - 4, size - 4);
			if (!isGhost) {
				ctx.fillStyle = color;
				ctx.fillRect(px + 5, py + 5, size - 10, size - 10);
			}
			return;
		}

		ctx.fillStyle = color;
		if (theme === 'modern') {
			ctx.beginPath();
			ctx.roundRect(px + 1.5, py + 1.5, size - 3, size - 3, 4);
			ctx.fill();
			if (!isGhost) {
				ctx.fillStyle = 'rgba(255,255,255,0.24)';
				ctx.fillRect(px + 4, py + 3, size - 8, 2.5);
			}
		} else {
			ctx.fillRect(px + 1, py + 1, size - 2, size - 2);
			if (!isGhost) {
				ctx.fillStyle = 'rgba(255,255,255,0.3)';
				ctx.fillRect(px + 1, py + 1, size - 2, 2);
				ctx.fillRect(px + 1, py + 1, 2, size - 2);
				ctx.fillStyle = 'rgba(0,0,0,0.3)';
				ctx.fillRect(px + 1, py + size - 3, size - 2, 2);
			}
		}
	}

	function drawBoard() {
		const ctx = canvasEl?.getContext('2d');
		if (!ctx) return;

		const theme = themeState.current;
		const pal = PALETTES[theme];

		ctx.fillStyle = pal.bg;
		ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

		// Subtle grid or LCD matrix
		for (let r = 0; r < ROWS; r++) {
			for (let c = 0; c < COLS; c++) {
				if (theme === 'brick') {
					ctx.strokeStyle = pal.grid;
					ctx.lineWidth = 1;
					ctx.strokeRect(c * CELL + 2.5, r * CELL + 2.5, CELL - 5, CELL - 5);
				} else {
					ctx.strokeStyle = pal.grid;
					ctx.lineWidth = 1;
					ctx.strokeRect(c * CELL, r * CELL, CELL, CELL);
				}
			}
		}

		// Placed blocks
		for (let r = 0; r < ROWS; r++) {
			const flashing = flashTimer > 0 && flashRows.includes(r);
			for (let c = 0; c < COLS; c++) {
				const v = board[r][c] as PieceType | 0;
				if (!v) continue;
				drawCell(ctx, c, r, CELL, flashing ? pal.flash : pal.colors[v], theme);
			}
		}

		// Active piece & ghost
		if (flashTimer <= 0 && (mode === 'playing' || mode === 'attract')) {
			const mat = getMatrix(activePiece.type, activePiece.rot);

			// Ghost shadow
			let ghostY = activePiece.y;
			while (!collides(activePiece.type, activePiece.rot, activePiece.x, ghostY + 1)) {
				ghostY++;
			}
			for (let r = 0; r < mat.length; r++) {
				for (let c = 0; c < mat[r].length; c++) {
					if (mat[r][c] && ghostY + r >= 0) {
						drawCell(ctx, activePiece.x + c, ghostY + r, CELL, pal.ghost, theme, true);
					}
				}
			}

			// Active piece
			const col = pal.colors[activePiece.type];
			for (let r = 0; r < mat.length; r++) {
				for (let c = 0; c < mat[r].length; c++) {
					if (mat[r][c] && activePiece.y + r >= 0) {
						drawCell(ctx, activePiece.x + c, activePiece.y + r, CELL, col, theme);
					}
				}
			}
		}
	}

	function drawNext() {
		const ctx = nextCanvasEl?.getContext('2d');
		if (!ctx) return;
		const theme = themeState.current;
		const pal = PALETTES[theme];
		const size = 14;

		ctx.fillStyle = pal.bg;
		ctx.fillRect(0, 0, 64, 52);

		const mat = getMatrix(nextType, 0);
		const offsetX = Math.floor((4 - mat[0].length) / 2);
		const offsetY = Math.floor((3 - mat.length) / 2);

		for (let r = 0; r < mat.length; r++) {
			for (let c = 0; c < mat[r].length; c++) {
				if (mat[r][c]) {
					drawCell(ctx, c + offsetX + 0.3, r + offsetY + 0.4, size, pal.colors[nextType], theme);
				}
			}
		}
	}

	function loop(ts: number) {
		if (!lastTime) lastTime = ts;
		const dt = Math.min(100, ts - lastTime);
		lastTime = ts;

		if (flashTimer > 0) {
			flashTimer -= dt;
			if (flashTimer <= 0) {
				finishLineClear();
			}
		} else if (mode === 'playing') {
			dropAccum += dt;
			const speed = Math.max(160, 520 - lines * 45);
			if (dropAccum >= speed) {
				dropAccum = 0;
				if (!collides(activePiece.type, activePiece.rot, activePiece.x, activePiece.y + 1)) {
					activePiece.y += 1;
				} else {
					lockPiece();
				}
			}
		} else if (mode === 'attract') {
			aiAccum += dt;
			if (aiAccum >= 135) {
				aiAccum = 0;
				if (!aiTarget) computeAiTarget();
				if (aiTarget) {
					if (activePiece.rot !== aiTarget.rot) {
						activePiece.rot = (activePiece.rot + 1) % SHAPES[activePiece.type].length;
					} else if (activePiece.x < aiTarget.x && !collides(activePiece.type, activePiece.rot, activePiece.x + 1, activePiece.y)) {
						activePiece.x += 1;
					} else if (activePiece.x > aiTarget.x && !collides(activePiece.type, activePiece.rot, activePiece.x - 1, activePiece.y)) {
						activePiece.x -= 1;
					} else if (!collides(activePiece.type, activePiece.rot, activePiece.x, activePiece.y + 1)) {
						activePiece.y += 1;
					} else {
						lockPiece();
					}
				}
			}
		}

		drawBoard();
		drawNext();
		rafId = requestAnimationFrame(loop);
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="handheld-shell relative mx-auto w-full max-w-[360px] rounded-[28px] p-4 sm:p-5 select-none">
	<!-- Top speaker & status bar -->
	<div class="mb-3 flex items-center justify-between px-1">
		<div class="flex items-center gap-2">
			<span class="size-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]"></span>
			<span class="font-pixel text-[10px] tracking-widest uppercase text-muted-foreground">
				{mode === 'attract' ? 'DEMO MODE' : mode === 'playing' ? 'LIVE PLAY' : mode === 'won' ? 'STAGE CLEAR' : 'TRY AGAIN'}
			</span>
		</div>
		<button
			type="button"
			onclick={toggleSound}
			aria-label={soundOn ? 'Mute mini-game sound' : 'Enable mini-game sound'}
			class="flex items-center gap-1.5 rounded-full border border-border/70 bg-background/40 px-2.5 py-1 text-xs font-medium text-foreground transition hover:border-primary"
		>
			{#if soundOn}
				<Volume2Icon class="size-3.5 text-primary" />
				<span>SFX On</span>
			{:else}
				<VolumeXIcon class="size-3.5 text-muted-foreground" />
				<span>Muted</span>
			{/if}
		</button>
	</div>

	<!-- Recessed Handheld Screen -->
	<div class="screen-bezel relative rounded-2xl border-2 border-border/80 p-3">
		<div class="flex items-start justify-center gap-3">
			<!-- Playfield Canvas -->
			<div class="relative overflow-hidden rounded-lg border border-border/60">
				<canvas
					{@attach attachBoardCanvas}
					width={COLS * CELL}
					height={ROWS * CELL}
					class="block h-[320px] w-[160px] sm:h-[360px] sm:w-[180px]"
				></canvas>

				<!-- Attract Overlay -->
				{#if mode === 'attract'}
					<div class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/55 p-3 text-center backdrop-blur-[1.5px]">
						<Badge variant="secondary" class="font-pixel text-[10px]">PLAYABLE DEMO</Badge>
						<p class="font-display text-sm font-bold leading-snug text-foreground">
							Clear {GOAL_LINES} lines right here.
						</p>
						<Button size="sm" onclick={startPlaying} class="font-semibold shadow-lg">
							<PlayIcon data-icon="inline-start" />
							Tap to Play
						</Button>
						<p class="text-[11px] text-muted-foreground">Arrow keys / Space or buttons below</p>
					</div>
				{/if}

				<!-- Win / Game Over Overlay -->
				{#if mode === 'won' || mode === 'gameover'}
					<div class="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-background/88 p-3.5 text-center backdrop-blur-xs">
						{#if mode === 'won'}
							<SparklesIcon class="size-7 text-primary" />
							<p class="font-pixel text-xs text-primary">4 LINES CLEARED</p>
							<p class="text-xs leading-relaxed text-muted-foreground">
								Want the full game? Play Marathon and 25-Line Challenge on Android.
							</p>
						{:else}
							<p class="font-pixel text-xs text-destructive">STACK FULL!</p>
							<p class="text-xs text-muted-foreground">Score: {score} · Lines: {lines}</p>
						{/if}
						<div class="mt-1 flex w-full flex-col items-center gap-2">
							<GooglePlayBadge size="sm" />
							<Button size="sm" variant="secondary" onclick={startPlaying} class="w-full text-xs">
								<RefreshCwIcon data-icon="inline-start" />
								Play Again
							</Button>
						</div>
					</div>
				{/if}
			</div>

			<!-- Side HUD -->
			<div class="flex w-[86px] flex-col gap-2.5">
				<div class="rounded-lg border border-border/60 bg-card/70 p-2 text-center">
					<div class="font-pixel text-[9px] text-muted-foreground">NEXT</div>
					<canvas {@attach attachNextCanvas} width="64" height="52" class="mx-auto mt-1 block rounded"></canvas>
				</div>

				<div class="rounded-lg border border-border/60 bg-card/70 p-2">
					<div class="font-pixel text-[8px] text-muted-foreground">SCORE</div>
					<div class="mt-1 font-pixel text-[11px] text-foreground">{score}</div>
				</div>

				<div class="rounded-lg border border-border/60 bg-card/70 p-2">
					<div class="font-pixel text-[8px] text-muted-foreground">GOAL</div>
					<div class="mt-1 font-pixel text-[11px] text-primary">
						{lines}/{GOAL_LINES}
					</div>
				</div>

				{#if bestScore > 0}
					<div class="rounded-lg border border-border/60 bg-card/70 p-2">
						<div class="font-pixel text-[8px] text-muted-foreground">BEST</div>
						<div class="mt-1 font-pixel text-[10px] text-foreground">{bestScore}</div>
					</div>
				{/if}

				<button
					type="button"
					onclick={startPlaying}
					class="mt-auto rounded-lg border border-border/70 bg-secondary/70 px-2 py-1.5 font-pixel text-[9px] text-secondary-foreground transition hover:border-primary"
				>
					RESET
				</button>
			</div>
		</div>
	</div>

	<!-- Tactile Handheld Controls -->
	<div class="mt-4 flex items-center justify-between gap-3 px-1">
		<!-- D-Pad -->
		<div class="grid grid-cols-3 gap-1.5">
			<div></div>
			<button
				type="button"
				onclick={rotate}
				aria-label="Rotate piece"
				class="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary text-secondary-foreground shadow-sm active:scale-95 active:bg-primary active:text-primary-foreground"
			>
				<RotateCwIcon class="size-4" />
			</button>
			<div></div>
			<button
				type="button"
				onclick={() => move(-1)}
				aria-label="Move left"
				class="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary text-secondary-foreground shadow-sm active:scale-95 active:bg-primary active:text-primary-foreground"
			>
				<ArrowLeftIcon class="size-4" />
			</button>
			<button
				type="button"
				onclick={softDrop}
				aria-label="Soft drop"
				class="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary text-secondary-foreground shadow-sm active:scale-95 active:bg-primary active:text-primary-foreground"
			>
				<ArrowDownIcon class="size-4" />
			</button>
			<button
				type="button"
				onclick={() => move(1)}
				aria-label="Move right"
				class="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary text-secondary-foreground shadow-sm active:scale-95 active:bg-primary active:text-primary-foreground"
			>
				<ArrowRightIcon class="size-4" />
			</button>
		</div>

		<!-- A / B Action Buttons -->
		<div class="flex items-center gap-3">
			<div class="flex flex-col items-center gap-1">
				<button
					type="button"
					onclick={hardDrop}
					aria-label="Hard drop"
					class="flex size-12 items-center justify-center rounded-full border-2 border-primary/70 bg-primary/20 font-pixel text-xs font-bold text-primary shadow-md transition active:scale-95 active:bg-primary active:text-primary-foreground"
				>
					DROP
				</button>
				<span class="font-pixel text-[9px] text-muted-foreground">SPACE</span>
			</div>
			<div class="flex flex-col items-center gap-1 -mt-5">
				<button
					type="button"
					onclick={rotate}
					aria-label="Rotate piece"
					class="flex size-13 items-center justify-center rounded-full border-2 border-primary bg-primary font-pixel text-xs font-bold text-primary-foreground shadow-lg transition active:scale-95"
				>
					ROT
				</button>
				<span class="font-pixel text-[9px] text-muted-foreground">UP / W</span>
			</div>
		</div>
	</div>
</div>
