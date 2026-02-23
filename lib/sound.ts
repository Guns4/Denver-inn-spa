/**
 * lib/sound.ts
 * Web Audio API — Metallic Chime generator.
 * No external files or packages required.
 * Generates a layered two-oscillator chime that sounds premium and subtle.
 */

let _ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!_ctx) {
        const Ctor = window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        _ctx = new Ctor();
    }
    // Resume if suspended (browser autoplay policy)
    if (_ctx.state === 'suspended') _ctx.resume();
    return _ctx;
}

/**
 * Play a soft metallic chime.
 * @param volume  0-1 scale (default 0.12 = 12%)
 */
export function playChime(volume = 0.12): void {
    try {
        const ctx = getCtx();
        if (!ctx) return;

        const now = ctx.currentTime;

        // ── Oscillator 1: fundamental pitch A5 (880 Hz) ──
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(880, now);
        osc1.frequency.exponentialRampToValueAtTime(660, now + 0.08);
        gain1.gain.setValueAtTime(volume, now);
        gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.45);

        // ── Oscillator 2: harmonic shimmer (1320 Hz) — adds the 'metallic' quality ──
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(1320, now);
        osc2.frequency.exponentialRampToValueAtTime(990, now + 0.06);
        gain2.gain.setValueAtTime(volume * 0.45, now);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now);
        osc2.stop(now + 0.3);
    } catch {
        // Silent fail — audio is enhancement only
    }
}

/** 10ms haptic pulse for supported mobile devices */
export function hapticPulse(ms = 10): void {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(ms);
    }
}
