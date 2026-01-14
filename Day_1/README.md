This project I'd like to write and run in Node.JS. Rules are I cannot use AI to write the code _for_ me, but I can use any source or AI system to answer questions and reference in order to solve syntactical and execution challenges. The algorithms, however, must all come from me.

We have a "dial" which rotates from 0 to 99. Rotating left subtracts, rotating right adds. If you add to 99, you must roll over to 0 and keep going (it's a dial). If you subtract from 0, you must go to 99 and then carry on your math. The dial always starts at 50.

The program will need to read in a Text file which is filled with a list of numbers (line by line) looking like 

L50
R32
L9
L2
R20

etc. either L or R followed by a number. L means subtract, R means add. 

At the end of any rotation, you have your current "net number." The answer to the puzzle is the number of times that "net number" is at zero. Not passes _through_ but lands _on_.


The algorithm is pretty simple.

Start at 50.

Value = Value + number. L is negative, R is positive. while Value < 0, add 99 until value >= 0. If Value > 99, subtract 99 until value <=99

To get things set up, I'm going to do 

`npm init -y`
and then you make the index.js, and then to run it:
`node index.js`

seanbailey@MacBook-Pro-4 Day_1 % node ./part2.js ./test_data.txt   
Processing file ./test_data.txt
Data read complete!
6
seanbailey@MacBook-Pro-4 Day_1 % node ./part2.js ./puzzle_input.txt
Processing file ./puzzle_input.txt
Data read complete!
6379
seanbailey@MacBook-Pro-4 Day_1 % 