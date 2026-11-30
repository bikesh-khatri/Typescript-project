abstract class Game {
  abstract start(): void;
}

class FootballGame extends Game {
  start(): void {
    console.log("Football game started with a kick off");
  }
}

class CricketGame extends Game {
  start(): void {
    console.log("Cricket game started with a toss");
  }
}

let football = new FootballGame();
let cricket = new CricketGame();

football.start();
cricket.start();
