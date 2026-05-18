/* Message card: Exact text "Watch out for slugs!"
making sure the player knows learns that they must tap the screen to advance the game. */
class Intro extends Phaser.Scene {
    constructor() {
        super("intro");
        this.CENTER_X = 1920 / 2;
        this.CENTER_Y = 1080 / 2;
    }
    preload() {}
    create () {
        this.cameras.main.fadeIn(250, 0, 0, 0);
        this.cameras.main.setBackgroundColor('#67BED9');
        this.input.keyboard.on('keydown', (event) => {
            this.handleInput(event.key, "scene1");
        });
        this.add.text(this.CENTER_X, 400, "Main Menu Screen", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 500, "press w to go to scene 1", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 600, "Watch out for slugs!", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
    }
    update () {}

    handleInput(input, nextScene) {

        switch(input) {

            case("w"):  // start game from main menu
                this.cameras.main.fade(250, 0, 0, 0);
                this.time.delayedCall(500, () => this.scene.start(nextScene));
                break;
            default:
                break;

        }
    }

}




// Message card: Exact text "That's good work!"
class Scene1 extends Phaser.Scene {
    constructor() {
        super("scene1");
        this.CENTER_X = 1920 / 2;
        this.CENTER_Y = 1080 / 2;
    }
    preload() {

    }
    create() {
        this.cameras.main.fadeIn(250, 0, 0, 0);
        this.cameras.main.setBackgroundColor('#67BED9');
        this.input.keyboard.on('keydown', (event) => {
            this.handleInput(event.key, "scene2");
        });
        this.add.text(this.CENTER_X, 400, "Gameplay: Jump over 2 slugs", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 500, "Press w to win and go to scene 2", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 600, "Press d to die and go to intro scene", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 300, "That's good work!", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);

        
    }
    update() {

    }

    handleInput(input, nextScene) {

        switch(input) {

            case("w"):  // if player gets to the end
                this.cameras.main.fade(250, 0, 0, 0);
                this.time.delayedCall(500, () => this.scene.start(nextScene));
                break;
            case("d"): // if player dies
                this.scene.start("intro");
            default:
                break;

        }
    }
}




// Message card: Exact text "Watch out for snails!"
class Scene2 extends Phaser.Scene {
    constructor() {
        super("scene2");
        this.CENTER_X = 1920 / 2;
        this.CENTER_Y = 1080 / 2;
    }
    preload() {

    }
    create () {
        this.cameras.main.fadeIn(250, 0, 0, 0);
        this.cameras.main.setBackgroundColor('#67BED9');
        this.add.text(this.CENTER_X, 300, "Gameplay: Jump over 2 snails", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 400, "Watch out for Snails!", {
            fontSize: '48px',
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);

        this.input.keyboard.on('keydown', (event) => {
            this.handleInput(event.key, "scene3");
        });
        this.add.text(this.CENTER_X, 500, "Press w to win and go to scene 3", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 600, "Press d to die and go to intro scene", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        
    }
    update () {

    }

    handleInput(input, nextScene) {

        switch(input) {

            case("w"):  // if player gets to the end
                this.cameras.main.fade(250, 0, 0, 0);
                this.time.delayedCall(500, () => this.scene.start(nextScene));
                break;
            case("d"): // if player dies
                this.scene.start("scene3");
            default:
                break;

        }
    }

}




// Message card: Exact text "Good job!"
class Scene3 extends Phaser.Scene {
    constructor() {
        super("scene3");
        this.CENTER_X = 1920 / 2;
        this.CENTER_Y = 1080 / 2;
    }
    preload() {}
    create () {
        this.cameras.main.fadeIn(250, 0, 0, 0);
        this.cameras.main.setBackgroundColor('#67BED9');
        this.input.keyboard.on('keydown', (event) => {
            this.handleInput(event.key, "ending");
        });
        this.add.text(this.CENTER_X, 500, "Press w to win and go to ending scene", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 600, "Press d to die and go to intro scene", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 700, "Good Job!", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
    }
    update () {}

    handleInput(input, nextScene) {

        switch(input) {

            case("w"):  // if player gets to the end
                this.cameras.main.fade(250, 0, 0, 0);
                this.time.delayedCall(500, () => this.scene.start(nextScene));
                break;
            case("d"): // if player dies
                this.scene.start("intro");
            default:
                break;

        }
    }

}




// Message card: Exact text "This is the last level!"
class Ending extends Phaser.Scene {
    constructor() {
        super("ending");
        this.CENTER_X = 1920 / 2;
        this.CENTER_Y = 1080 / 2;
    }
    preload() {}
    create () {
        this.cameras.main.fadeIn(250, 0, 0, 0);
        this.cameras.main.setBackgroundColor('#67BED9');
        this.input.keyboard.on('keydown', (event) => {
            this.handleInput(event.key, "intro");
        });
        this.add.text(this.CENTER_X, 500, "Press w to go back to main menu", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
        this.add.text(this.CENTER_X, 600, "This is the last level!", {
            stroke: '#000000',
            strokeThickness: 8
        }).setOrigin(0.5, 0.5);
    }
    update () {}

    handleInput(input, nextScene) {

        switch(input) {

            case("w"):  // if player gets to the end
                this.cameras.main.fade(250, 0, 0, 0);
                this.time.delayedCall(500, () => this.scene.start(nextScene));
                break;
            case("d"): // if player dies
                this.scene.start("intro");
            default:
                break;

        }
    }

}




const game = new Phaser.Game({
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1920,
        height: 1080
    },

    scene: [Intro, Scene1, Scene2, Scene3, Ending],
    title: "Rolly Polly To The End",
});
