/**
 * @func 数组去重
 * 
 *@param {Array} arr 数组
 * @return {Array} 去重后的数组 
 * @author zzj
 * @date 2026-12-21
 */
function unique(arr) {
  //参数校验
  //数组的静态方法 没有实例化
  //JS没有类，只有对象
  //Array.isArray() 判断是否是数组
  if (!Array.isArray(arr)) {
    throw new Error('参数必须是数组')
  }
  //去重逻辑
  let res = []
  for (let i = 0; i < arr.length; i++) {
    let flag = true //是否重复
    for (let j = 0; j < res.length; j++) {
      if (arr[i] === res[j]) {
        flag = false
        break
      }
    }
    if (flag) {
      res.push(arr[i])
    }
  }
  return res
}
console.log(unique([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3]))