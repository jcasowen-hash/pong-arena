export function aiMove(engine, difficulty) {
  const paddle = engine.players[1];
  const ball = engine.ball;

  const center = paddle.y + 50;
  const diff = ball.y - center;

  paddle.y += diff * difficulty;

  paddle.y = Math.max(0, Math.min(400, paddle.y));
}
