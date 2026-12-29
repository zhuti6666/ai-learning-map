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
//代码执行时，分支
//在变量环境中的可以在声明阶段访问，但在词法环境中的不可以在声明前执行
//变量提升的本质是在编译阶段完成内存分配的
//代码执行阶段是按顺序执行的