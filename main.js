



// // 1- write a program that allow to user enter number that print it

// var x = window.prompt("enter a number") ;
// console.log(x);




// // // 2- write a program that take number from user than print yes if that number can divide by 3 and 4 otherwise print no

// var x = 12 ;


// console.log( x%3==0 && x%4==0);




// // // 3- write a program that allows the user to insert 2 integer than print the max


// var x = window.prompt("enter a number") ;
// var y = window.prompt("enter a number") ;

// if(x>y)
// {
//     console.log(x);
// }
// else 
// {
//     console.log(y);
// }




// // // 4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

// // //example 1
// var x = window.prompt("enter a number") ;


// if (x > 0)
// {
//     console.log("positive") ;
// }

// else if (x == 0)
// {
//     console.log('zero') ;
// }

// else if (x < 0)
// {
//     console.log('negative')
// }
// else
// {
//     console.log('nun')
// }






// // // example 2


// var num = window.prompt("enter a number");


// switch(true)

// {
//     case num<0:
//     {
//         console.log('negative') ;
//         break ;
//     }
//     case num>0:
//     {
//         console.log('positive') ;
//         break ;
//     }
//     case num==0:
//     {
//         console.log('zero')
//         break ;
//     }
//     default:
//         {
//             console.log('invalid number') ;
//         }
// }





// // // 5- write a program that take 3 integers from user than print the max element and the min element

// var x = window.prompt("enter a number") ;
// var y = window.prompt("enter a number") ;
// var z = window.prompt("enter a number") ;

// let max = Math.max(x , y , z)
// let min = Math.min(x , y , z)

// console.log('max element = ' + max)
// console.log('min element = ' + min)







// // // 6-Write a program that allows the user to insert integer number then check If a number is oven or odd



// var x = window.prompt("enter a number");
// if( x%2==0)
// {
//     console.log("even")
// }

// else
// {
//     console.log("odd")
// }




// // //7- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant


// var x = window.prompt("enter a letter") ;

// switch(x)
// {
//     case "a":
//     case "u":
//     case "e":
//     case "o":
//     case "i":
//         console.log("vowel") ;
//         break ;


//         default:
            
//                 console.log("not vowel")
        
// } ;





// // 8-Write a program that allows user to insert integer then print all numbers between 1 to that’s number


// var i = window.prompt("enter a number")


// for (num = 0; num < i; num+=1)

//     console.log(num);







// // 9-Write a program that allows user to insert integer then print a multiplication table up to 12.




// var x = window.prompt("enter a number") ;


// for(num=1 ; num<=12 ; num+=1)
// {
//     y=x*num
//     console.log(y)
// }





// // 10- Write a program that allows to user to insert number then print all even numbers between 1 to this number



// var z = window.prompt("enter a number") ;



// for (num = 0 ;num <= z ; num++)
// {
//     if(num%2==0)
//     console.log(num)
// }





// //11-Write a program that take two integers then print the power



// var x = window.prompt("enter a fnumber") ;
// var y = window.prompt("enter a snumber") ;


// console.log(x**y)


// // 12- Write a program to enter marks of five subjects and calculate total, average and percentage.

// var math = +window.prompt("enter a Marks") ;
// var science = +window.prompt("enter a Marks") ;
// var historyy = +window.prompt("enter a Marks") ;
// var english = +window.prompt("enter a Marks") ;
// var arabic = +window.prompt("enter a Marks") ;



// total = math + science + historyy + english + arabic ;


// console.log(total) ;

// Average = total / 5 ;


// console.log(Average) ;

// Percentage = (total / 500) * 100 ;

// console.log(Percentage) ;














// //13- Write a program to input month number and print number of days in that month.




// var x =Number(window.prompt("enter the month"))

// switch(x)
// {
//     case 4:
//     case 6:
//     case 9:
//     case 11:

//     console.log("Days in Month: 30")
//     break;
    


//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:

//     console.log("Days in Month: 31")
//     break;
    

//     case 2 :
//     console.log("Days in Month: 28")
//     break;
    

//     default :
//     console.log ("the month number is incorrect")
//     break;
// }



// //14 - Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer, Find percentage and grade



// var Physics = Number(window.prompt("enter the subject grades"))
// y = 60 ;
// x = (Physics/y)*100 ;

// if(x>=90)
// {
//     console.log("A")
// }
// else if(x>=80)
// {
//     console.log("B")
// }
// else if(x>=70)
// {
//     console.log("C")
// }
// else if(x>=60)
// {
//     console.log("D")
// }
// else if(x>=40)
// {
//     console.log("E")
// }
// else if(x<40)
// {
//     console.log("F")
// }



//15- Write a program to print total number of days in month


// var monthNum = Number(window.prompt("enter a month number"))

// switch(monthNum)
// {
//     case 4:
//     case 6:
//     case 9:
//     case 11:

//     for( var i = 1 ; i <= 30 ; i++)
//     {
//         console.log(i)
//     }
//     break ;

//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
    

//     for( var i = 1 ; i <= 31 ; i++)
//     {
//         console.log(i)
//     }
//     break ;


//     case 2:
//         for( var i = 1 ; i <= 28 ; i++)
//     {
//         console.log(i)
//     }
//     break ;

//     default:
//         console.log("the month number is incorrect")

// }



//16-Write a program to check whether an alphabet is vowel or consonant



// var character = window.prompt("enter a character") ;

// switch (character)
// {
//     case "a":
//     case "e":
//     case "o":
//     case "u":
//     case "i":
//         console.log("vowel")
//         break ; 
//         default :
//         console.log("unvowel")
// }




// 19-



var x = +prompt("enter a fnumber");
var y = prompt("اعد إدخال العملية الحسابية");
var z = +prompt("enter a snumber");
if(y=1)
{
    var o = x + z ;
    console.log(o)
}
else if (y=2)
    {
    var w = x-z ;
    console.log(w)
}
else if (y=3)
    {
    var p = x/z ;
    console.log(p)
}
else if (y=4)
    {
    var l = x*z ;
    console.log(l)
}
else(y>5)
{
    console.log("اعد إدخال العملية الحسابية")
}






