function frankenSplice(arr1, arr2, index) {
    let arrFrank = arr2.slice();
    let i = 0;
  
    for(let element of arr1){
      arrFrank.splice(index + i, 0, element);
      i++;
    }
    console.log(arrFrank);
    return arrFrank;
  }
  
  frankenSplice([1, 2, 3], [4, 5], 1); //returns [4, 1, 2, 3, 5]