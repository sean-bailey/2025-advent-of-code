#Okay pretty straightforward now

#We open the file, get the ranges from the split (or handle them one at a time who cares)
#We then iterate through each of those ranges and find the ID numbers which have a repeating pattern in there
#put em all in a list, once you're done, add em all together and you're done
#We probably can do this pretty piss easy. It has to be an even amount of digits so len%2=0
#split it in half, check if the first half equals the back half, if so put it in where you need it to go



import os
import sys
import argparse




#In part 2, an ID is invalid if it is made only of some sequence of digits repeated at least twice
#like 12341234 (1234 two times), 123123123 (123 three times), 1212121212 (12 five times), and 1111111 (1 seven times) are all invalid IDs.

#that seven times thing is an odd number! That would throw it for a loop and never be caught.




#this becomes a factorization problem. We take the length of the string, find its integer divisor numbers, split it into those divisors, see if
#any of those lengths has any combination of digits repeated at least twice

def factorize(inputlength):
    #so in here we're going to iterate through and find all the factors of a given number, and then their multiplication pair, and then return 
    #a list of the pairs
    outputarray=[]

    for i in range(1,inputlength):
        if inputlength % i ==0:
            outputarray.append((i,int(inputlength/i)))
    return outputarray

def checkIfNumber(inputnum):
    checklength = len(str(inputnum))
    factorarray = factorize(checklength)
    for item in factorarray:
        length = item[0]
        multiplier = item[1]
        chunk = str(inputnum)[:length]
        if chunk * multiplier == str(inputnum):
            return True
    return False

def getDataFromFile(inputFile):
    with open(inputFile,"r") as f:
        data = f.read().strip()

    return data

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--infile", help="Input File path")
    args = parser.parse_args()
    datastring = getDataFromFile(args.infile)
    stringlist=datastring.split(",")
    matchlist=[]
    #we now have the range
    for item in stringlist:
        splitlist=item.split("-")
        firstval = int(splitlist[0])
        secondval = int(splitlist[1])
        for i in range(firstval,secondval+1):
            if checkIfNumber(i):
                matchlist.append(i)
    finalval = sum(matchlist)
    print(finalval)

if __name__ == "__main__":
    main()

    


    