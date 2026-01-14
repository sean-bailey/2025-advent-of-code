#Okay pretty straightforward now

#We open the file, get the ranges from the split (or handle them one at a time who cares)
#We then iterate through each of those ranges and find the ID numbers which have a repeating pattern in there
#put em all in a list, once you're done, add em all together and you're done
#We probably can do this pretty piss easy. It has to be an even amount of digits so len%2=0
#split it in half, check if the first half equals the back half, if so put it in where you need it to go



import os
import sys
import argparse





#simple function, take in a number, determine its length, see if that length is even, if so, split it into two equal halves, and check if those halves equal each other

def checkIfNumber(inputnum):
    if len(str(inputnum))%2==0:
        print(inputnum)
        splitlength = int((len(str(inputnum))/2))#-1) #something about this logic isn't quite right.
        # I know python indices are 0 indexed, and a length of 2 needs to go from 0 to 1
        #but its internal operations already account for that 
        print(splitlength)
        if splitlength > 0:
            if int(str(inputnum)[:splitlength]) == int(str(inputnum)[splitlength:]):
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

    


    