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

async function loadClock() {
    const res = await fetch("clock.json");
    const data = await res.json();
    return data.timeCheck;
}

class Clock {
    constructor(hour, minute, second) {
        this.hour = hour;
        this.minute = minute;
        this.second = second;
    }
}


async function ClockWork(){

//IF you want to use the json
// const time = await loadClock();
// const clock = new Clock(time.currentHour, time.currentMinute, time.currentSecond);


//IF you want to use real time
const now = new Date();
const clock = new Clock(
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0")
);

    //For Hours
    let thours = clock.hour.split("").map(Number);

    //For Minutes
    let tminutes = clock.minute.split("").map(Number);

    //For Seconds
    let tseconds = clock.second.split("").map(Number);

    RollOut('.tensHours');
    // NumberEight();
    AdjustTimeTo(thours[0]);

    RollOut('.onesHours');
    // NumberOne();
    AdjustTimeTo(thours[1]);


    RollOut('.tensMinutes');
    // NumberSeven();
    AdjustTimeTo(tminutes[0]);

    RollOut('.onesMinutes');
    // NumberSeven();
    AdjustTimeTo(tminutes[1]);


    RollOut('.tensSeconds');
    // NumberSix();
    AdjustTimeTo(tseconds[0]);

    RollOut('.onesSeconds');
    AdjustTimeTo(tseconds[1]);

   const ticking = setInterval(() =>{

    if(tseconds[1] < 9){

        tseconds[1]++;

    RollOut('.onesSeconds');
    AdjustTimeTo(tseconds[1]);
    } else {

    tseconds[1] = 0;

    RollOut('.onesSeconds');
    AdjustTimeTo(tseconds[1]);

    tseconds[0]++

    RollOut('.tensSeconds');
    AdjustTimeTo(tseconds[0]);

    }

    if (tseconds[0] === 6){

        tseconds[0] = 0;
        RollOut('.tensSeconds');
        AdjustTimeTo(tseconds[0]);

        if(tminutes[1] < 9){
        tminutes[1]++

        RollOut('.onesMinutes');
        AdjustTimeTo(tminutes[1]);
        } else {
        tminutes[1] = 0;

        RollOut('.onesMinutes');
        AdjustTimeTo(tminutes[1]);

        tminutes[0]++

        RollOut('.tensMinutes');
        AdjustTimeTo(tminutes[0]);
        }
    }

    if(tminutes[0] === 6){
       
        tseconds[0] = 0;
        RollOut('.tensSeconds');
        AdjustTimeTo(tseconds[0]);

        tminutes[0] = 0;
        RollOut('.tensMinutes');
        AdjustTimeTo(tminutes[0]);

        if(thours[1] < 9){
        thours[1]++

        RollOut('.onesHours');
        AdjustTimeTo(thours[1]);

        } else {
        thours[1] = 0;

        RollOut('.onesHours');
        AdjustTimeTo(thours[1]);

        thours[0]++

        RollOut('.tensHours');
        AdjustTimeTo(thours[0]);
        } 
    }

    
   if(thours[0] > 2 && thours[1] > 4){

    RollOut('.tensHours');
    thours[0] = 0;
    AdjustTimeTo(thours[0]);

    RollOut('.onesHours');
    thours[1] = 0;
    AdjustTimeTo(thours[1]);


    RollOut('.tensMinutes');
    tminutes[0] = 0;
    AdjustTimeTo(tminutes[0]);

    RollOut('.onesMinutes');
    tminutes[1] = 0;
    AdjustTimeTo(tminutes[1]);


    RollOut('.tensSeconds');
    tseconds[0] = 0;
    AdjustTimeTo(tseconds[0]);

    RollOut('.onesSeconds');
    tseconds[1] = 0;
    AdjustTimeTo(tseconds[1]);

   }
   }, 1000);
}

ClockWork();