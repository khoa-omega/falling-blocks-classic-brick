/**
 * Original real-time Web Audio API retro chiptune synthesizer.
 * Generates 100% original arcade sound effects and short original chiptune loops
 * without any copyrighted melodies or external audio files.
 */

export type SfxName =
	| 'move'
	| 'rotate'
	| 'drop'
	| 'lock'
	| 'lineClear'
	| 'quadClear'
	| 'levelUp'
	| 'gameOver';

export type TrackId = 'pixel-pulse' | 'brick-groove';

class RetroSynth {
	private ctx: AudioContext | null = null;
	private bgmTimer: ReturnType<typeof setInterval> | null = null;
	private stepIndex = 0;
	private activeTrack: TrackId | null = null;
	public muted = false;

	private ensureContext(): AudioContext | null {
		if (typeof window === 'undefined') return null;
		if (!this.ctx) {
			const AudioCtx =
				window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
			if (!AudioCtx) return null;
			this.ctx = new AudioCtx();
		}
		if (this.ctx.state === 'suspended') {
			void this.ctx.resume();
		}
		return this.ctx;
	}

	private playTone(
		freq: number,
		duration: number,
		type: OscillatorType = 'square',
		gainPeak = 0.08,
		delay = 0,
		freqEnd?: number
	) {
		if (this.muted) return;
		const ctx = this.ensureContext();
		if (!ctx) return;

		const now = ctx.currentTime + delay;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();

		osc.type = type;
		osc.frequency.setValueAtTime(freq, now);
		if (freqEnd !== undefined) {
			osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
		}

		gain.gain.setValueAtTime(0.0001, now);
		gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
		gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

		osc.connect(gain);
		gain.connect(ctx.destination);

		osc.start(now);
		osc.stop(now + duration + 0.02);
	}

	playSfx(name: SfxName) {
		switch (name) {
			case 'move':
				this.playTone(260, 0.035, 'square', 0.05, 0, 310);
				break;
			case 'rotate':
				this.playTone(440, 0.05, 'square', 0.06, 0, 620);
				break;
			case 'drop':
				this.playTone(220, 0.06, 'triangle', 0.09, 0, 90);
				break;
			case 'lock':
				this.playTone(150, 0.055, 'triangle', 0.08, 0, 110);
				break;
			case 'lineClear':
				this.playTone(523.25, 0.07, 'square', 0.07, 0);
				this.playTone(659.25, 0.07, 'square', 0.07, 0.065);
				this.playTone(783.99, 0.12, 'square', 0.07, 0.13);
				break;
			case 'quadClear':
				[523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
					this.playTone(n, 0.09, 'square', 0.08, i * 0.055);
				});
				break;
			case 'levelUp':
				[392, 493.88, 587.33, 783.99].forEach((n, i) => {
					this.playTone(n, 0.1, 'triangle', 0.09, i * 0.07);
				});
				break;
			case 'gameOver':
				[392, 349.23, 311.13, 261.63, 196].forEach((n, i) => {
					this.playTone(n, 0.14, 'sawtooth', 0.06, i * 0.11);
				});
				break;
		}
	}

	startTrack(track: TrackId) {
		this.stopTrack();
		this.activeTrack = track;
		this.stepIndex = 0;

		// Original 16-step arcade arpeggio motifs (C minor pentatonic / F dorian)
		const melodies: Record<TrackId, { lead: number[]; bass: number[]; stepMs: number }> = {
			'pixel-pulse': {
				lead: [523.25, 0, 622.25, 587.33, 523.25, 392.0, 466.16, 0, 587.33, 622.25, 783.99, 0, 698.46, 622.25, 587.33, 466.16],
				bass: [130.81, 130.81, 155.56, 155.56, 174.61, 174.61, 146.83, 196.0],
				stepMs: 145
			},
			'brick-groove': {
				lead: [349.23, 440.0, 523.25, 0, 587.33, 523.25, 440.0, 392.0, 349.23, 0, 466.16, 523.25, 659.25, 587.33, 523.25, 0],
				bass: [174.61, 174.61, 130.81, 130.81, 146.83, 146.83, 196.0, 130.81],
				stepMs: 165
			}
		};

		const data = melodies[track];
		const tick = () => {
			if (this.muted) return;
			const leadNote = data.lead[this.stepIndex % data.lead.length];
			const bassNote = data.bass[Math.floor(this.stepIndex / 2) % data.bass.length];

			if (leadNote > 0) {
				this.playTone(leadNote, 0.11, 'square', 0.035);
			}
			if (this.stepIndex % 2 === 0 && bassNote > 0) {
				this.playTone(bassNote, 0.14, 'triangle', 0.045);
			}
			this.stepIndex += 1;
		};

		tick();
		this.bgmTimer = setInterval(tick, data.stepMs);
	}

	stopTrack() {
		if (this.bgmTimer) {
			clearInterval(this.bgmTimer);
			this.bgmTimer = null;
		}
		this.activeTrack = null;
	}

	get currentTrack(): TrackId | null {
		return this.activeTrack;
	}
}

export const retroSynth = new RetroSynth();
