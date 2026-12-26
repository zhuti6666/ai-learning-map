//Set O(n) 时间复杂程度 key查值
//HashMap O(1) 时间复杂程度 key查值
//Set 不重复的数据容器 
function unique(arr) {
  //参数校验
  if (!Array.isArray(arr)) {
    console.log('type error');
    return [];
  }
  return [...new Set(arr)]; //Set是一个类，返回一个对象