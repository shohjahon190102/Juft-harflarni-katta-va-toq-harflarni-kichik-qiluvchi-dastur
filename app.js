function right() {
    let matn = document.getElementById("text").value.trim();
    let matn2 = "";
    for(let i = 0; i<matn.length;i++)
    {
        if(i%2 !=0){
            matn2+=matn[i].toUpperCase()
        }else{
            matn2+=matn[i].toLowerCase()
        }
        document.getElementById("output").innerHTML = matn2;
    
    }
}