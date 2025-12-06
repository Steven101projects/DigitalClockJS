import { allPix, 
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
} from './clockLib.js'


function ClearAll() {
    for (let key in allPix) {
        allPix[key].style.backgroundColor = "";
    }
}

function AdjustTimeTo(number){
                ClearAll();
      switch (number) {
        case 9: NumberNine(); break;
        case 8: NumberEight(); break;
        case 7: NumberSeven(); break;
        case 6: NumberSix(); break;
        case 5: NumberFive(); break;
        case 4: NumberFour(); break;
        case 3: NumberThree(); break;
        case 2: NumberTwo(); break;
        case 1: NumberOne(); break;
        case 0: NumberZero(); break;
    }
}

function SingleCountDown(p) {
    return new Promise(resolve => {

        RollOut(p);

        let time = 9;


        const timer = setInterval(() => {


            AdjustTimeTo(time);

            if (time < 0) {
                clearInterval(timer);
                resolve(true);   // this replaces finished(true)
                return;
            }

            time = time - 1;

        }, 1000);
    });
}

document.getElementById("start").addEventListener("click", async function() {

    const result = await SingleCountDown(".isa");

    if (result) {
        const box = document.getElementById("singleNum");

        box.style.backgroundColor = "red";

        setTimeout(function() {
            box.style.backgroundColor = "rgb(209, 209, 255)";
        }, 1000);
    }
});

// DO A DROPDOWN FOR HOW LONG
async function DoubleCountDown(howLong) {

    let stopDouble = false;

    RollOut('.sampuan');

    let tenths = 0;

    switch (howLong) {
        case 100: tenths = 9; AdjustTimeTo(9); break;
        case 90:  tenths = 8; AdjustTimeTo(8); break;
        case 80:  tenths = 7; AdjustTimeTo(7); break;
        case 70:  tenths = 6; AdjustTimeTo(6); break;
        case 60:  tenths = 5; AdjustTimeTo(5); break;
        case 50:  tenths = 4; AdjustTimeTo(4); break;
        case 40:  tenths = 3; AdjustTimeTo(3); break;
        case 30:  tenths = 2; AdjustTimeTo(2); break;
        case 20:  tenths = 1; AdjustTimeTo(1); break;
        case 10:  tenths = 0; AdjustTimeTo(0); break;
    }

    while (tenths >= 0 && !stopDouble) {

        await new Promise(resolve => {
                            document.getElementById('stopButton').addEventListener('click', function(){
            stopDouble = true;
        })

            RollOut('.wans');


            let time = 9;
            AdjustTimeTo(time);

            const timer = setInterval(() => {

                
                            if (stopDouble) {
                    clearInterval(timer);
                    resolve();
                    return;
                }
                
                time--;

                AdjustTimeTo(time);

                

                if (time < 0) {

        tenths--;

        if (tenths >= 0) {
            RollOut('.sampuan');
            AdjustTimeTo(tenths);
        } else {
            RollOut('.sampuan');
            ClearAll();
        }

                    clearInterval(timer);
                    resolve();
                }

            }, 1000);
        });

    }
}


document.getElementById("startDouble").addEventListener('click', function() {
    const value = document.getElementById("dropDownDouble").value;
    DoubleCountDown(Number(value));
});



AllPixies();

