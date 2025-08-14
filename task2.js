function  onlyCharacter( str ) {
        
if(typeof str !=="string"){
    return  "Invalid" 
} 

    return str.split("").filter(char => char !==" ").join("").toUpperCase()
 


} 
console.log(onlyCharacter( " ha ck m e 1 @ru.c  n  "));


