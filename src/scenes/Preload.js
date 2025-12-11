import Phaser from "phaser";

class PreloadScene extends Phaser.Scene {
    constructor() {
        super("PreloadScene");
    }

    preload() {

       
        this.load.image('monster', 'imgs/monster-cover.png');

        this.load.image('title', 'imgs/title.png');

        this.load.image('background', 'imgs/background.png');
        this.load.image('pauseBtn', 'imgs/button-pause.png');

        this.load.spritesheet('startBtn', 'imgs/button-start.png', {
            frameWidth: 401,
            frameHeight: 143
        });

        this.load.spritesheet('candies', 'imgs/candy.png', {
            frameWidth: 82,
            frameHeight: 98
        });

        this.load.image('floor', 'imgs/floor.png');

        this.load.image('gameover', 'imgs/gameover.png');
    }

    create() {
        this.scene.start("MenuScene");
    }
}

export default PreloadScene;