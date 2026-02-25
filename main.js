import GameEngine from "./gameEngine.js";
import { aiMove } from "./ai.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let engine = new GameEngine();
let mode = null;
let aiDifficulty = 0;

window.startLocal = function () {
  mode = "local";
  engine.reset();
  requestAnimationFrame(loop);
};

window.startAI = function (difficulty) {
  mode = "ai";
  aiDifficulty = difficulty;
  engine.reset();
  requestAnimationFrame(loop);
};

function loop() {
  engine.update();

  if (mode === "ai") {
    aiMove(engine, aiDifficulty);
  }

  render();

  if (!engine.finished) {
    requestAnimationFrame(loop);
  }
}

function render() {
  ctx.clearRect(0, 0, engine.width, engine.height);

  ctx.fillStyle = "white";

  ctx.fillRect(engine.ball.x, engine.ball.y, 10, 10);
  ctx.fillRect(0, engine.players[0].y, 15, 100);
  ctx.fillRect(785, engine.players[1].y, 15, 100);

  ctx.font = "30px Arial";
  ctx.fillText(engine.players[0].score, 350, 50);
  ctx.fillText(engine.players[1].score, 450, 50);
}

document.addEventListener("keydown", (e) => {
  if (!mode) return;

  if (e.key === "w") engine.movePlayer(0, "up");
  if (e.key === "s") engine.movePlayer(0, "down");

  if (mode === "local") {
    if (e.key === "ArrowUp") engine.movePlayer(1, "up");
    if (e.key === "ArrowDown") engine.movePlayer(1, "down");
  }
});
