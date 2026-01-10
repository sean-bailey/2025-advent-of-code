//import statements, kinda like python
const { createReadStream } = require('fs'); //Don't forget this is javascript so we need to put in semicolons


//We now need a function which is able to take in a string which starts with a letter (either L or R, I bet we can be restrictive)
//and followed by a number of indeterminite size. it then needs to parse that and return either a positive number if R and a negative number if L.

//we need to isolate the numbers from the string. We need to first ensure the string starts with L or R, and report gracefully if not. 
//we then need to ensure it is followed by a number, and report gracefully if not.
//finally, we need to then extract the number, and determine the L or the R effect on the number, then retun that value.
//because it's going to be called by an async function, then we need to ensure that it's also async

function returnLineValue(line){
    //console.log(line);
    const firstLetter=line[0];
    //console.log(firstLetter);
    const onlyNumbers=line.replace(/[^0-9]/g,'');
    //console.log(onlyNumbers);
    var numValue = parseInt(onlyNumbers);
    //console.log(numValue);
    if (firstLetter.match(/[a-zA-Z]/)){
        if (firstLetter.toUpperCase() === 'L'){
            numValue = numValue * (-1);
            //console.log("L detected, doing a modification...");
            //console.log(numValue);
            return numValue;
        }
        else if (firstLetter.toUpperCase() === 'R'){
            //we don't actually need to do this but I'm going to keep code consistency

            numValue = numValue * (1);
            //console.log("R Detected, doing modification...");
            //console.log(numValue);
            return numValue;
        }
        else {
            console.error(`Line did not start with L or R: ${line}`)
        }
    }
    else {
        console.error(`Line did not start with a letter: ${line}`)
    }

}


//now we need the function which handles the overflow logic
//if it goes below zero, add 99 until it gets above zero, if it gets above 99, subtract 99 until it gets below 99
//better, we just need to use absolute value and modulo!



//our crossedZero logic is flawed. I was trying to be elegant about this.
//My thought was essentially a number line from 1-100. We wanted to count each time it rolled from 100 back to 1, or from 1 to 100
function touchZero(begin,change){
    const mod = 100; //the size of our potential number
    if (change == 0 ){
        return 0;
    }
    if (change > 0){
        //we need to determine where our "first" click will be, that first click (since we're turning right) will be the remainder between our size and our starting position
        let firstclickaway=mod-begin; //so you need to go firstclickaway clicks to get to 0 from our start point. If begin is at 0, we need to turn the dial 100 times. Makes sense so far.
        //naturally, if this value is less than our change, we need to not worry about it
        if (firstclickaway > change)
        {
            return 0;
        }
        //now we should be able to do the cute trick here
        //we know that our delta is greater than our first click. so we need to add in at least one, and then subtract our first click from our delta, and then divide by 100 and do a floor
        let outputValue = 1 + Math.floor((change-firstclickaway)/mod);
        return outputValue;
    }
    else //change is below zero, so same logic but just in reverse
        {   
            let firstclickaway;
            if (begin == 0){ //the logic here is that if we start at 0, we can't count that as a "touching zero" this case, so we need to set it to 100 clicks away!
                firstclickaway = mod;
            }
            else{
                firstclickaway=begin;
            }
            if (firstclickaway > Math.abs(change)){
                return 0;
            }
            let outputValue = 1 + Math.floor((Math.abs(change)-firstclickaway)/mod);
            return outputValue;

    }
}

function calculateRotation(currentValue,currentTurn){
    //something to understand with modulo: if the first number is negative and the second is positive, the answer is negative.
    //if the first number is positive and the second is negative, the answer is positive.
    //if both are negative, the answer is negative.
    //so all we need to do is take the currentValue and add it to the currentTurn, then %50 it. If that value is positive, we're done.
    //If that value is negative, we add 100 to it.


    //our crossedZero logic is flawed. I was trying to be elegant about this.
    //My thought was essentially a number line from 1-100. We wanted to count each time it rolled from 100 back to 1, or from 1 to 100

    var crossedZero=0;
    var newValue=currentValue+currentTurn;
    crossedZero = touchZero(currentValue,currentTurn);
    
    //for javascript, negative numbers have one extra
    //We need 
    //if ((currentValue <0 && newValue >0) || newValue == 0)
    //{
    //    crossedZero = crossedZero +1;
    //}
   
    newValue=newValue%100;
    
    if (newValue<0){
        newValue=newValue+100;
    }
    
    //console.log("NewValue Is:");
    //console.log(newValue);
    
    return [newValue,crossedZero];
        //newValue;


}



//we need to be able to open up a file of unknown size, on a computer of unknown of compute or memory.
//This means we need to load the file in a chunked or streaming manner into a fixed buffer
//As it's a streaming function it needs to be async

async function processFile(filePath) {
    //we declare a file stream
    var currentVal=50;
    var numZeroes=0;
    const stream = createReadStream(filePath, 'utf-8');
    //now we're going to need a buffer to hold the current line we are processing
    let currentLine;
    //and an array
    let buffer = [];
    //now, each time a chunk of data is available (we've read something from the file stream, or, any stream, really)
    //we will fire off the 'data' event
    stream.on('error', (err) => {
  console.error('Stream Error:', err);
});
    stream.on('data', (chunk) => {
        const lines = chunk.toString().split('\n') //the file will be line by line
        //now we need to push the new lines into the buffer array
        for (const line of lines){
            //now we need to pass the line over to our processing function
            //placeholder
            //so we'll take that line 
            //console.log(line);
            let cleanedVal;
            let crossedZero;
            let temparray;
            cleanedVal=parseInt(returnLineValue(line));
            //console.log("cleanedVal is");
            //console.log(cleanedVal);
            temparray = calculateRotation(currentVal,cleanedVal);
            currentVal = temparray[0];
            crossedZero = temparray[1];
            //console.log("CurrentVal is ");
            //console.log(currentVal);
            
            //in Part 2, we need to consider every time we pass _over_ a zero, not just if we land on a zero. 
            numZeroes = numZeroes + crossedZero;
            //if (currentVal == 0){
            //    numZeroes = numZeroes +1;
            //}

            //now when we want to "pop" the data out of our buffer array
            const processedLine = buffer.shift();

        }
    }
);
stream.on('end', () => {
    console.log("Data read complete!");
    console.log(numZeroes);
}
);


}

const inputFile = process.argv[2];
console.log(`Processing file ${inputFile}`);

processFile(inputFile);
