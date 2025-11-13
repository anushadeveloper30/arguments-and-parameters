
// Arguments (parameter) cutomization k liye 
// without parameter varaibale k tarhan hote hai jo argument ko handle krte hai 

function greetuser(greet) {
    swal('Welcome to our JavaScript 😍', `${greet} 🥰`);
}

greetuser('Hello There');
greetuser('Assalam.o.Alaikum');
greetuser('Holla');
greetuser('Hi');



//with parameter

function greetuser(name) { // parameter (1 ya ziada ho sakte hain)
    swal('Welcome to our JavaScript 😍', `Hello ${name}`);
}

greetuser(prompt('Enter your name:')); // argument diya gaya hai

function userData(name,fName,age,rollNo,course){
  document.writeln(`<h1>User Name: ${name}</h1> <h1>fName: ${fName}</h1> <h1>age: ${age}</h1>
    <h1>rollNo: ${rollNo}</h1> <h1>course: ${course}</h1>`);
}
userData('Anusha Akhter', 'Akhter Humayun' , 20 , 414485 , 'Modern Web Application');
userData (prompt('enter your name:'))
userData (prompt('enter your fName:'))
userData (prompt('enter your age:'))
userData (prompt('enter your rollNo:'))
userData (prompt('enter your course:'))

function userData(name, fName, age, rollNo, course) {
  document.writeln(`<center><font face="Broadway" size="8" color="#c099ff">Personal Info</font>
    <font face='Arial' color='red' size='4'><h1>User Name: ${name}</h1> <h1>fName: ${fName}</h1> <h1>age: ${age}</h1>
    <h1>rollNo: ${rollNo}</h1> <h1>course: ${course}</h1></font></center>`);
}
userData('anusha akhter', 'akhter humayun', 20, 414485, ["modern web application", "AI","Graphics Designer"]);


