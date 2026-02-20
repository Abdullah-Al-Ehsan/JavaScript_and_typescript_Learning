
let x=1;

a();
b();

function a(){
    let x=10;
    console.log(x);
}

function b(){
    let x=100;
    console.log(x);
}


/*

   Global Exe Context: [

   JS first assign all the memory as undefined for every variable and function.

   memory:
   x = undefined
   a : {} = undefined
   b : {} = undefined


   after memory occupied:
   
   x = 1                           " for every function, GEC will execute"
   Global Exe Context: [
   memory :
   x = undefined
   after memory occupied: 
   x=10
   ]

   Global Exe Context: [
   memory :
   x = undefined
   after memory occupied:
   x=100
   ]



  ]
*/