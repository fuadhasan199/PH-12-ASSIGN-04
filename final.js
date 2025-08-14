function totalFine( fare ) { 

    if( typeof fare !=="number" || fare <=0){
            return "Invalid"
    }
    
    let fine=fare + fare * (20/100) +30 
    return fine
} 






function  onlyCharacter( str ) {
        
if(typeof str !=="string"){
    return  "Invalid" 
} 

    return str.split("").filter(char => char !==" ").join("").toUpperCase()
 


}





function  bestTeam( player1, player2 ) {
          
if(typeof player1 !=="object" || typeof player2 !=="object" || typeof player1 ===null || typeof player2 ===null ) {

    return  "Invalid"  
} 

const good_team_1=player1.foul + player1.cardY +player1.cardR  

const good_team_2=player2.foul + player2.cardY +player2.cardR  


if( good_team_1 < good_team_2){
    return player1.name 
} 
else if( good_team_1 > good_team_2){
    return player2.name
} 
 else {
    return "Tie" 

 }


} 




function  isSame(arr1 , arr2 ) {
    
   if(!Array.isArray(arr1) || !Array.isArray(arr2)) {

      return "Invalid"

   } 

   if(arr1.length !== arr2.length){
      return false
   }
   for(let i=0; i< arr1.length;i++){

       if(arr1[i] !==arr2[i]){
        return false
       }

   } 
   return true

} 





function  resultReport( marks ) {
          if(!Array.isArray(marks)){
             return "Invalid" 
          } 
          let total=0
          let fail=0 
          let pass=0
          for( let i=0; i<marks.length; i++){
            total=total+ marks[i] 

            if(marks[i] >= 40){
                pass=pass+1
            } 
            else{
                fail=fail+1
            }
          } 
          
     
     let finalScore = 0;
    if (marks.length > 0) {
        finalScore = Math.round(total / marks.length);
    }

    
    return {
        finalScore: finalScore,
        pass: pass,
        fail: fail
    };
}  