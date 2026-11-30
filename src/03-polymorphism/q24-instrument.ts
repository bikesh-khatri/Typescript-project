class Instrument {
  play(): void {
    console.log("Playing instrument");
  }
}

class Guitar extends Instrument {
  play(): void {
    console.log("Guitar is playing: Strum Strum");
  }
}

class Piano extends Instrument {
  play(): void {
    console.log("Piano is playing: Plink Plonk");
  }
}

class Drum extends Instrument {
  play(): void {
    console.log("Drum is playing: Boom Boom");
  }
}

let guitar = new Guitar();
let piano = new Piano();
let drum = new Drum();

guitar.play();
piano.play();
drum.play();
