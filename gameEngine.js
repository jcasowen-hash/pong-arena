export default class GameEngine {
  constructor() {
    this.width = 800;
    this.height = 500;
    this.paddleHeight = 100;
    this.paddleWidth = 15;
    this.maxScore = 5;
    this.reset();
  }

  reset() {
    this.players = [
      { y: 200, score: 0 },
      { y: 200, score: 0 }
    ];
    this.finished = false;
    this.resetBall();
  }

  resetBall() {
    this.ball = {
      x: this.width / 2,
      y: this.height / 2,
      vx: Math.random() > 0.5 ? 5 : -5,
      vy: (Math.random() - 0.5) * 8
    };
  }

  movePlayer(index, direction) {
    const speed = 6;

    if (direction === "up") this.players[index].y -= speed;
    if (direction === "down") this.players[index].y += speed;

    this.players[index].y = Math.max(
      0,
      Math.min(this.height - this.paddleHeight, this.players[index].y)
    );
  }

  update() {
    if (this.finished) return;

    this.ball.x += this.ball.vx;
    this.ball.y += this.ball.vy;

    if (this.ball.y <= 0 || this.ball.y >= this.height)
      this.ball.vy *= -1;

    if (
      this.ball.x <= this.paddleWidth &&
      this.ball.y >= this.players[0].y &&
      this.ball.y <= this.players[0].y + this.paddleHeight
    ) {
      this.ball.vx *= -1;
    }

    if (
      this.ball.x >= this.width - this.paddleWidth &&
      this.ball.y >= this.players[1].y &&
      this.ball.y <= this.players[1].y + this.paddleHeight
    ) {
      this.ball.vx *= -1;
    }

    if (this.ball.x < 0) {
      this.players[1].score++;
      this.checkWin();
      this.resetBall();
    }

    if (this.ball.x > this.width) {
      this.players[0].score++;
      this.checkWin();
      this.resetBall();
    }
  }

  checkWin() {
    if (
      this.players[0].score >= this.maxScore ||
      this.players[1].score >= this.maxScore
    ) {
      this.finished = true;
    }
  }
}
