function multiplyByTwo(matrix) {
  const result = [];
  
  for (let i = 0; i < matrix.length; i++) {
    
    for (let j = 0; j < matrix[i].length; j++) {
      
      result.push(matrix[i][j] * 2);
    }
  }
  
  return result;
}


const matrix = [
  [11, 22],
  [33, 44],
  [55, 66],
];

console.log(multiplyByTwo(matrix)); // [ 22, 44, 66, 88, 110, 132 ]
