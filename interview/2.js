function unique(arr) {
  //参数校验
  if (!Array.isArray(arr)) {
    throw new Error('Input must be an array');
  }
  //去重逻辑
  return [...new Set(arr)];
}
const res = [...new Set(arr)];
for (let i = 0; i < arr.length; i++) {
  if (res.indexOf(arr[i]) === -1) {
    res.push(arr[i]);
  }
}
return res;