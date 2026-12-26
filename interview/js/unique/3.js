function unique(arr) {
  //参数校验
  if (!Array.isArray(arr)) {
    console.log('type error');
    return [];
  }
  //去重逻辑
  //filter方法返回一个新数组，数组中的元素是通过检查指定数组中符合条件的所有元素 过滤
  //结果是过滤后的新数组，原数组不会被改变
  return Array.prototype.filter.call(arr, (item, index) => {
    console.log(item, index);
    //boolean ture 保留 ，false 删除
    return arr.indexOf(item) === index;

  });
}

