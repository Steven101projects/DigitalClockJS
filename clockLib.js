const allPix = {};


function RollOut(plate){

document.querySelectorAll(plate).forEach(p => {
    allPix[p.id] = p;
});

}

function AllPixies() {
    for (let pix in allPix) {
        console.log(pix);
    }
}

function Light(bar){

     for (let key in bar) {
        let el = bar[key];
        el.style.backgroundColor = "black";
    }
}

function HorizontalOne() {

    let pix1 = allPix.a1;
    let pix2 = allPix.a2;
    let pix3 = allPix.a3;
    let pix4 = allPix.a4;
    let pix5 = allPix.a5;

    const horizontalBar = { pix1, pix2, pix3, pix4, pix5 };

    Light(horizontalBar);
}

function HorizontalTwo(){
    let pix1 = allPix.d4;
    let pix2 = allPix.d8;
    let pix3 = allPix.d12;
    let pix4 = allPix.d16;
    let pix5 = allPix.d20;

    const horizontalBar = { pix1, pix2, pix3, pix4, pix5 };

        Light(horizontalBar);
}

function HorizontalThree(){
     let pix1 = allPix.g7;
    let pix2 = allPix.g14;
    let pix3 = allPix.g21;
    let pix4 = allPix.g28;
    let pix5 = allPix.g35;

    const horizontalBar = { pix1, pix2, pix3, pix4, pix5 };

        Light(horizontalBar);
}

function VerticalOne(){
       let pix1 = allPix.a1;
    let pix2 = allPix.b2;
    let pix3 = allPix.c3;
    let pix4 = allPix.d4;

    const verticalBar = { pix1, pix2, pix3, pix4 };

        Light(verticalBar);
}

function VerticalTwo(){
    let pix1 = allPix.a5;
    let pix2 = allPix.b10;
    let pix3 = allPix.c15;
    let pix4 = allPix.d20;

    const verticalBar = { pix1, pix2, pix3, pix4 };

        Light(verticalBar);
}

function VerticalThree(){
    let pix1 = allPix.d4;
    let pix2 = allPix.e5;
    let pix3 = allPix.f6;
    let pix4 = allPix.g7;

    const verticalBar = { pix1, pix2, pix3, pix4 };

        Light(verticalBar);
}

function VerticalFour(){
    let pix1 = allPix.d20;
    let pix2 = allPix.e25;
    let pix3 = allPix.f30;
    let pix4 = allPix.g35;

    const verticalBar = { pix1, pix2, pix3, pix4 };

        Light(verticalBar);
}


function NumberOne() {
    VerticalTwo();
    VerticalFour();
}

function NumberTwo() {
    HorizontalOne();
    HorizontalTwo();
    HorizontalThree();
    VerticalTwo();
    VerticalThree();
}

function NumberThree() {
    HorizontalOne();
    HorizontalTwo();
    HorizontalThree();
    VerticalTwo();
    VerticalFour();
}

function NumberFour() {
    VerticalOne();
    VerticalTwo();
    HorizontalTwo();
    VerticalFour();
}

function NumberFive() {
    HorizontalOne();
    HorizontalTwo();
    HorizontalThree();
    VerticalOne();
    VerticalFour();
}

function NumberSix() {
    HorizontalOne();
    HorizontalTwo();
    HorizontalThree();
    VerticalOne();
    VerticalThree();
    VerticalFour();
}

function NumberSeven() {
    HorizontalOne();
    VerticalTwo();
    VerticalFour();
}

function NumberEight() {
    HorizontalOne();
    HorizontalTwo();
    HorizontalThree();
    VerticalOne();
    VerticalTwo();
    VerticalThree();
    VerticalFour();
}

function NumberNine() {
    HorizontalOne();
    HorizontalTwo();
    HorizontalThree();
    VerticalOne();
    VerticalTwo();
    VerticalFour();
}

function NumberZero() {
    HorizontalOne();
    HorizontalThree();
    VerticalOne();
    VerticalTwo();
    VerticalThree();
    VerticalFour();
}

export { allPix, 
    RollOut, 
    AllPixies, 
    NumberOne,
    NumberTwo,
    NumberThree,
    NumberFour,
    NumberFive,
    NumberSix,
    NumberSeven,
    NumberEight,
    NumberNine,
    NumberZero
}