function generatePattern(size) {
    let result = "";
    
    for (let i = size; i >= 1; i--) {
 
      for (let j = 1; j <= i; j++) {
        result += "* ";
      }
    
      result += "\n";
    }
    
    return result;
  }

  console.log(generatePattern(3)); 
  

  
  
  console.log(generatePattern(5)); 
  
