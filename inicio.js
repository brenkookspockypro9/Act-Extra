class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
this.load.image("fondoB","assets/fondoB.jpg");
this.load.image("pajaro2","assets/pajaro2.png");
this.load.image("tronco1","assets/tronco1.jpg");
this.load.image("boton","assets/boton.png"); 

}


create(){

// ACTIVIDAD: ancho y alto
const ancho = this.scale.width;
const alto = this.scale.height;
this.add.image(ancho / 2, alto / 2, "fondoB")
.setDisplaySize(ancho, alto);

this.add.text(100,200,"FLIPPY",{
    fontSize:"40px",
    fill:"#55aa10"
});

// ACTIVIDAD: Agregar boton
this.add.text(40,300,"COMIENZA TOCANDO EL BOTON",{
    fontSize:"20px",
    fill:"#5c26027c"
});

let boton = this.add.image(ancho / 2, alto * .60, "boton")
.setScale(0.1)
.setInteractive();

boton.once("pointerdown",()=>{
            this.scene.start("GameOver");
        });
    }
}