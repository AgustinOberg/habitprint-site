import { wantsLessMotion } from '@/client/dom';

/**
 * The ink that jumps off a seal when the day is done: drops, and small prints of the same stamp.
 * It falls and dries before it lands. The numbers are the ones of the app.
 */

interface Piece {
  startX: number;
  startY: number;
  /** In pixels per second. */
  speedX: number;
  speedY: number;
  size: number;
  /** How far a drop is from being a perfect circle. */
  stretch: number;
  /** In seconds. */
  duration: number;
  /** It turns in the paper and flips over it, in radians per second. */
  turn: number;
  flip: number;
  color: string;
  /** Without one it is a drop. */
  shape: Path2D | null;
  bornAt: number;
}

const PIECES = { least: 18, most: 38 } as const;
/** Out of five pieces, how many are prints. */
const PRINTS_IN_FIVE = 3;
const PIECE_SIZE = { least: 10, most: 38 } as const;
const GRAVITY = 1150;
/** How fast the air stops a piece. Paper and ink are light, so they brake soon and then float down. */
const DRAG = 2.6;
/** The part of the flight in which a piece grows out of the seal, and the one in which it dries. */
const GROWN_AT = 0.1;
const DRIES_AT = 0.6;

const between = (least: number, most: number) => least + Math.random() * (most - least);
const clamped = (size: number) => Math.min(PIECE_SIZE.most, Math.max(PIECE_SIZE.least, size));

const canvas = document.createElement('canvas');
canvas.className = 'burst';
canvas.setAttribute('aria-hidden', 'true');

let pieces: Piece[] = [];
let isFlying = false;

const draw = (now: number) => {
  const context = canvas.getContext('2d');
  if (context === null) return;
  const ratio = Math.min(2, window.devicePixelRatio);
  const width = Math.round(window.innerWidth * ratio);
  const height = Math.round(window.innerHeight * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);

  pieces = pieces.filter(({ bornAt, duration }) => now - bornAt < duration * 1000);
  for (const piece of pieces) {
    const time = Math.max(0, now - piece.bornAt) / 1000;
    const progress = time / piece.duration;
    const braked = (1 - Math.exp(-DRAG * time)) / DRAG;
    const fall = GRAVITY / DRAG;
    const wetness = Math.min(1, (1 - progress) / (1 - DRIES_AT));
    const scale = Math.min(1, progress / GROWN_AT, wetness);
    context.save();
    context.translate(
      piece.startX + piece.speedX * braked,
      piece.startY + fall * time + (piece.speedY - fall) * braked,
    );
    context.rotate(piece.turn * time);
    context.scale(scale, scale * Math.cos(piece.flip * time));
    context.fillStyle = piece.color;
    if (piece.shape === null) {
      context.beginPath();
      context.ellipse(0, 0, piece.size / 2, (piece.size * piece.stretch) / 2, 0, 0, Math.PI * 2);
      context.fill();
    } else {
      const unit = piece.size / 100;
      context.scale(unit, unit);
      context.translate(-50, -50);
      context.fill(piece.shape, 'evenodd');
    }
    context.restore();
  }

  if (pieces.length > 0) {
    requestAnimationFrame(draw);
    return;
  }
  isFlying = false;
  canvas.remove();
};

interface BurstParams {
  from: DOMRect;
  /** The path of the stamp. */
  shape: string;
  color: string;
  /** A small burst is for one more time of a day that is not done yet. */
  amount?: number;
}

export const burst = ({ from, shape, color, amount = 1 }: BurstParams) => {
  if (wantsLessMotion()) return;
  const size = from.width;
  const path = new Path2D(shape);
  const count = Math.round(Math.min(PIECES.most, Math.max(PIECES.least, 14 + size / 8)) * amount);
  const bornAt = performance.now();
  for (let index = 0; index < count; index += 1) {
    const angle = ((index + between(-0.4, 0.4)) / count) * Math.PI * 2;
    const speed = (260 + size * 3.1) * between(0.35, 1.25) * (0.6 + 0.4 * amount);
    const isPrint = index % 5 < PRINTS_IN_FIVE;
    pieces.push({
      // Every piece leaves the edge of the seal outwards and a little up, so they hang before they fall.
      startX: from.left + from.width / 2 + size * 0.36 * Math.cos(angle),
      startY: from.top + from.height / 2 + size * 0.36 * Math.sin(angle),
      speedX: speed * Math.cos(angle),
      speedY: speed * Math.sin(angle) - speed * 0.45,
      size: isPrint
        ? clamped(size * between(0.12, 0.2) + 5)
        : clamped(size * between(0.05, 0.09) + 2) / 1.6,
      stretch: between(0.8, 1.25),
      duration: between(0.85, 1.45),
      turn: between(-5, 5),
      flip: between(3, 9),
      color,
      shape: isPrint ? path : null,
      bornAt,
    });
  }
  if (isFlying) return;
  isFlying = true;
  document.body.append(canvas);
  requestAnimationFrame(draw);
};
