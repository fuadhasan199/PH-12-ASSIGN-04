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
console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"));


