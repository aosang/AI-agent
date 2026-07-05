// 写一个参数类型的方法，提取任意给定函数的参数
/** 
  * @param arg1
  * @param arg2
**/

 const foo = (arg1: string, arg2: number): void => {

 }


// 1.解决三目运算符匹配问题
// extends 关键字： 1.继承 2.约束 3.判断
type MyParameters<T> = T extends (...args: infer U) => void? U : false

//  2.将已知变为未知
// const t: MyParameters<typeof foo>