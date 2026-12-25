var Dewan = "Mobin"
var family = "Dewan" 

console.log( Dewan );
console.log( family );

let x = 50
let y = 100
let z = (y*x)


console.log( z );


let mainhero = "ironman";
let supportone = "thor";
let supporttwo = "captainAmerica";
let villian = "drDoom";

if (mainhero == "ironman" && supportone == "thor" && supporttwo == "captainAmerica") 
    {

    console.log("villian ses"); }

   else if (mainhero == "ironman" && supportone == "thor") {
        console.log("war jitte kosto hoia jabe");
    }

    else if ( supportone == "thor" && supporttwo == "captainAmerica" ) {
        console.log( "ironman re niya ay toder dara hobe na");        
    }

 else {
    console.log("amra ses");
} 

let area = "Dhaka"
let salary = 200000
let age = 22

if (area == "Dhaka") 
    { 
        if ( salary==200000) 
            { 
             if (age>=20 && age<=30) 
                {   
                    console.log("tumi done");             
            } 
            else 
                {
                console.log("boyos e somossa");
                
            }
            
        }
        
        else { console.log( "taka kamao" );
         }

    } 

else { console.log( "meye Dhakar baire dibo na");

    
}



function math () {
    let A = 5
    let B = 5
    let C = A*B
    console.log(C);
    
}

math ()

function Yeasin () {
    let father = "Golam ambia Dewan father of"
    let son = " yeasin dewan Mobin"
    let logic= father + son
    console.log(logic);
    
}

Yeasin()

let Names = [ "Mobin", "yeasin" , "sajid" , "Rabbi" ];
console.log(Names);

let {Name,Zone,Years} = { 
    Name: "Mobin Dewan",
    Years : 25 ,
    Zone: "Dhaka"
}
console.log( Name,Zone,Years); 

function info (name,Years) {
    console.log(`my name is ${name} and age is ${Years}`);
    
}

info("Mobin",24)
info("yeasin",25)
info("sajid",20)
info("rabbi",30)



