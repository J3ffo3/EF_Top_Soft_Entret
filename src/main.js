import Phaser from "phaser";
import GameScene from "./scenes/Game.js";
import MenuScene from "./scenes/Menu.js";
import PreloadScene from "./scenes/Preload.js";
import GameOverScene from "./scenes/GameOver.js";

let config = {
    type: Phaser.AUTO,
    width: 720,
    height: 1280,
    scene: [
        PreloadScene,
        MenuScene,
        GameScene,
        GameOverScene
    ],
    parent: "game-container",
    backgroundColor: "#000000",
    scale: {
        mode: Phaser.Scale.FIT,       
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 720,    
        height: 1280  
    },
    
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 800 },
            debug: true
        }
    },
};

new Phaser.Game(config);