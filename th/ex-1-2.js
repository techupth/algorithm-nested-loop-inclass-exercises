function sumAllValues(matrix) {
  let sum = 0;
  
  for (let i = 0; i < matrix.length; i++) {
   
    for (let j = 0; j < matrix[i].length; j++) {
      
      sum += matrix[i][j];
    }
  }
  
  return sum;
}


const matrix = [
  [11, 25, 18],
  [30, 16, 12],
  [20, 15, 13],
];

console.log(sumAllValues(matrix)); 