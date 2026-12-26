function unique(arr) {
  //参数校验
  if (!Array.isArray(arr)) {
    console.log('type error');
    return [];
  }
  //去重逻辑
  //0（nlogn）排序，1（n）遍历
  arr = arr.sort();
  let res = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    //相邻元素不相同，保留
    if (arr[i] !== arr[i - 1]) {
      res.push(arr[i]);
    }
  }
  return res;
}