//声明阶段的代码
var myname = undefined;
function showName() {
  console.log('函数showName被调用')
}

//执行阶段的代码
showName()
console.log(myname)
myname = 'zengz'

//var 带来变量提升
//let 也可以带来提升，但他的内存空间是在词法环境中
