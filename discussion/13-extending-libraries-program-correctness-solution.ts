import { Star } from "../include/shapes.js";

/* Exercise 1: Extending Libraries
* Implement ShrinkingStar, which has the following new methods, in addition to
* those of Star:
*
* moveBy(dx: number, dy: number): ShrinkingStar
*  - returns this, moved by dx and dy to new coordinates
* 
* shrink(d: number): ShrinkingStar
*  - returns a new ShrinkingStar at the same coordinates, with radius divided
*    by d
* 
* The new class should not add any members to the public interface except for
* the above methods.
*/
export class ShrinkingStar {
  private star: Star;
  constructor(
    private x: number,
    private y: number,
    private r: number,
    private ctx?: CanvasRenderingContext2D
  ) {
    this.star = new Star(x, y, r, ctx);
  }

  moveTo(x1: number, y1: number): ShrinkingStar {
    this.x = x1;
    this.y = y1;
    this.star.moveTo(this.x, this.y);
    return this;
  }

  grow(m: number): ShrinkingStar {
    return new ShrinkingStar(this.x, this.y, this.r * m, this.ctx);
  }

  moveBy(dx: number, dy: number): ShrinkingStar {
    return this.moveTo(this.x + dx, this.y + dy);
  }

  shrink(d: number): ShrinkingStar {
    return new ShrinkingStar(this.x, this.y, this.r / d, this.ctx);
  }
}

// Run `npm start` and open the URL printed to your console to see the star.

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main(): Promise<void> {
  const canvas = document.getElementById("canvas") as HTMLCanvasElement;
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;

  ctx.fillStyle = "gold";
  ctx.strokeStyle = "black";

  const x = canvas.width / 2;
  const y = canvas.height / 2;
  const star = new Star(x, y, 40, ctx);

  await sleep(1000);
  star.moveTo(x + 100, y);

  await sleep(1000);
  star.grow(2);

  // Uncomment the following lines after implementing ShrinkingStar
  ctx.fillStyle = "blue";

  await sleep(1000);
  const shrinkingStar = new ShrinkingStar(x + 100, y, 80, ctx);

  await sleep(1000);
  shrinkingStar.moveBy(-100, 0);
  await sleep(1000);
  shrinkingStar.shrink(4);
}

main();

/* Exercise 2: Program Correctness */
