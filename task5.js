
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
console.log(resultReport([99, 87, 67, 12 ,87]));



