var sentence = 'World War II changed the world forever. During World War II, many countries fought together and against each other. World War II affected soldiers, families, and cities. After World War II ended, people tried to rebuild their homes. Books about World War II teach us history lessons. Movies about World War II show bravery and sacrifice. Teachers talk about World War II in class. Museums remember World War II heroes. Even today, World War II stories are shared by grandparents. World War II remains one of the most important events in world history.'

// for (var i = 0 ; i <= sentence.length ; i++){
//   if(sentence.slice(i, i + 12) === 'World War II'){
//    sentence = sentence.slice(0,i) + 'The Second World War' + sentence.slice(i+12 )
//   }
// }


// var specificIndex = sentence.indexOf("World War II" , 3)

// if (specificIndex !== -1) {
// sentence = sentence.slice(0, specificIndex) + "the Second World War" + sentence.slice(specificIndex + 12);
// }
// console.log(sentence)

var newText = sentence.replaceAll("World War II", "the Second World War");

console.log(newText)


// var personName = 'ibad'

// var firstLetter = personName.slice(0,1)

// var firstLetter = personName.charAt(2)

// console.log(firstLetter)



function greeting() {
    for (var i = 1; i <= 10; i++) {
        document.write('2 x ' + i + '=' + (2 * i) + "<br />")
    }
}


//arguments pass hoty hen function call karty waqt
//parameters wo values hoti he jahan argument se value arhi hoti he

// function sumOfTwoNumbers(numberOne , numberTwo){
//     var numberOne = numberOne;
//     var numberTwo = numberTwo;
//     var sum = numberOne - numberTwo
//     console.log(sum)
// }


// function askSubjectMarks() {
//     var subOne = +prompt("Enter your first subject marks")
//     var subTwo = +prompt("Enter your second subject marks")
//     var subThree = +prompt("Enter your third subject marks")
//     var subFour = +prompt("Enter your forth subject marks")
//     var subFive = +prompt("Enter your fifth subject marks")

//     getTotal(subOne, subTwo, subThree, subFour, subFive)
// }


// function getTotal(One, two, three, four, five) {
//     var sum = One + two + three + four + five
//     console.log(sum)
//     var totalMarks = 500;
//     var percentage = (sum / totalMarks) * 100
//     console.log(percentage)

//     gradingSystem(percentage)
// }

// function gradingSystem(percentage) {

//     if (percentage >= 80) {
//         console.log("Grade A+ \n Excellent")
//     }
//     else if (percentage >= 70) {
//         console.log("Grade A \n Very Good ")
//     }
//     else if (percentage >= 60) {
//         console.log("Grade B \n good")
//     }
//     else if (percentage >= 50) {
//         console.log("Grade C \n You need to Improve")
//     }
//     else if (percentage < 50) {
//         console.log("Grade F \n Fail")
//     }

// }


function greet(){
    var userName = prompt("What's your name??")
    welcomeUser(userName)
}


function welcomeUser(userName = 'User'){
    console.log("Welcome to my website " + userName)
}

// // console.log(new Date())


// // function greet(personName = 'User') {
// //     console.log("welcome to my website " + personName)
// // }

// // greet("ibad")


// // function getSumOfTwoNumbers(numOne , numTwo){
// //     var result = numOne + numTwo 
// //     return result
// // }


// // var output = getSumOfTwoNumbers(10,20)
// // console.log(output)



// var myDate = new Date()

// console.log(myDate)

// var today = new Date()
// console.log(today)

// today.getDay()

// today.getFullYear()

// today.getHours()

// today.getMinutes()

// new Date().getMinutes()

// new Date().getMilliseconds()

// new Date()

// new Date().toString()

// new Date('January 30 2026')

// new Date('January 30 2030')

// var today = new Date()

// var zainDOB = new Date('December 23 2008')

// today - zainDOB

// 1000 * 60 *60*24

// 538931567351 / 86400000

// var userName = 'sohaib' // Global Variable


// function sumOfTwo(){
//     var userName = 'ali' //local variable
//     console.log(userName)
// }


// console.log(userName)


// function checkSignal(userInput) {
//     if (userInput === '') return
//     var color = userInput.toLowerCase()

//     if (color === "red") {
//         return "STOP";
//     } else if (color === "yellow") {
//         return "READY";
//     } else if (color === "green") {
//         return "GO";
//     } else {
//         return "INVALID";
//     }
// }

// function checkTrafficSignal() {
//     var userInput = prompt("Enter signal color (Red,Yellow,Green)", 'red');
//     var message = checkSignal(userInput);
//     alert(message);
// }

function checkName(userInput){

    if(userInput === 'ibad'){
        return 'you are a teacher'
    } else{
        return 'you are student'
    }

}



function getStarted(){
    var userInput = prompt("Enter your name")
    var output = checkName(userInput)

    console.log(output)


}