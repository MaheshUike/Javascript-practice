function show(){
    let name = "Private name";

    function inner(){
        console.log(name)
    }

    console.dir(inner)
}

show()