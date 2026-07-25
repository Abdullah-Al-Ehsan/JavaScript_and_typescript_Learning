
fa();  // this works
fb();  // reference error


// function statement

function fa(){
    console.log("a called");
}


// funnction expression

let fb = function(){
    console.log("b called");
}

//fa();
//fb();