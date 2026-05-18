class Intro extends Phaser.Scene {
    constructor() {
        super("intro");
    }

}




const game = new Phaser.Game({
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1920,
        height: 1080
    },

    scene: [Intro],
    title: "Rolly Polly To The End",
});

