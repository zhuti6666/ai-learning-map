//0（n)遍历一次
//空间换时间
function unique(arr) {
  //参数校验
  if (!Array.isArray(arr)) {
    console.log('type error');
    return [];
  }
}
let res = []
//js是简单语言 早期没有hashmap
//HashMap 数据结构 
let obj = {} //对象字面量
for (let i = 0; i < arr.length; i++) {
  //get 读操作 动态看待
  //arr[i] 当前项 作为key变量
  //obj[variable] 变量作为key
  //判断对象中是否有这个属性
  //.name 常量
  if (!obj[arr[i]]) {
    res.push(arr[i])
    obj[arr[i]] = true
  }
}