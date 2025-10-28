# s = "Hello,Bhagyesh"
# print(s[1]) #second letter
# print(s[-1]) #last letter
# print(s[6:14]) #Bhagyesh
# print(s[:5]) #Hello
# print(s[6:])#ffrom 6th letter upto end
# print(s[::-1])# negative indexing returns string from last
# --------------------------------------------------

# string concatenation

# str1="Hello"
# str2="World"
# conc=str1+" "+str2 
# print(conc)  #output Hello World
# -----------------------------------------
# string repetition
# rep="python"*4
# print(rep) #ouptut-pythonpythonpythonpython
# -----------------------------------------
# String Methods
# text=" Hello Bhagyesh "
# print(text.lower())
# print(text.upper())
# print(text.strip()) # removes the extra space between quotes
# print(text.replace("Bhagyesh","Stefan"))
# print(text.split(",")) #splits a string into new substring
# print("".join(text)) #used to join words those are splitted by split method 
# print(text.find("Bhagyesh"))
# print(text.startswith(" Hello")) #return in boolean values
# print(text.endswith("Bhagyesh "))# also returns a boolean values
#string formatting 
import pyttsx3
engine = pyttsx3.init()

# For Mac, If you face error related to "pyobjc" when running the `init()` method :
# Install 9.0.1 version of pyobjc : "pip install pyobjc>=9.0.1"

engine.say("sushil is looking for job a as python full stack developer.")
engine.runAndWait()