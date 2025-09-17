//java script note this will be examples for lab2 
//instruction: copy and paste or write examples here to record it
//the paste example into the browser console to see the outcome

//objects section
[object].[object].[method]

var car = {
    make: "Tesla",
    model: "Model 3",
    year: 2020,
    color: "Red",
    start: function(){
        console.log("Car started!");
    }
};

   
//variables 
var x = 5; 
var y = 6; 
var z = x+y;

var number = 100; 

if(number ==100){
    console.log("True")
} else {
    console.log("False")
};

if(number == 99){
    console.log("True")
} else {
    console.log("False")
};

if(number == 100){
    console.log("Number is 100");
} else if (number < 100){ 
    console.log("Number is less than 100.");
} else {
    console.log("Number is greater than 100.");
};

for(var i=0; i<1000, i++){
    //code her will run 1000 times, then move on to the next
}

for(var i in data){
var counter = 0;  
while(counter < 1000){ 
    counter += 1
}
}

var directory = {"employees":[
    {"firstname":"John", "lastname":"Doe"},
    {"firstname":"Anna", "lastname":"Smith"},
    {"firstname":"Peter", "lastname":"Jones"},
]}

console.log(directory.employees)
console.log(directory.employees[1]);
console.log(directory.employees[1].firstname);

var dataset = {
    "type: "Feature",
    "geometry": {
        "type": "Point", 
        "coordinates": [41.2, 174.7]
    }, 
    "properties": {
        "name": "Wellington, New Zealand"
    }
}

console.log(dataset);
console.log(dataset.type);
console.log(dataset.geomerty.coordinates);
console.log(dataset.properties);

var directory = {"employees":[
      {"firstname":"John", "lastname":"Doe"},
    {"firstname":"Anna", "lastname":"Smith"},
    {"firstname":"Peter", "lastname":"Jones"},
]}

var data = directory.employees;
console.log(data);

for(var i in data){
    fname = data[i].firstname;
    lname = data[i].lastname;
    console.log(fname);
    console.log(lname);
}

document.getElementById("foo");

document.getElementsByClassName("class-name");

document.getElementById("foo").addEventListener("click", displayDate);

function displayDate() {
    document.getElementById("foo").innerHTML = Date();

}

<script src="https://code.jquery.com/jquery-3.3.1.min.js"></script>