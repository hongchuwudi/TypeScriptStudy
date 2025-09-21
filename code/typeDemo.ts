// 数组类型:
let arr1: number[] = [1, 2, 3];
let arr2: Array<string> = ['a', 'b', 'c'];

// 联合类型:
let union: number | string = 1
union = 'hello'

// 联合数组类型:
let unionArr: (string | number)[] = [1, 'a', 2, 'b']

// 声明对象类型:
type CustomArray = (number | string)[]
let arr3: CustomArray = [1, 'a', 2, 'b']
let arr4: CustomArray = ['a', 1, 'b', 2]

// 函数类型:
// 1.函数参数类型声明:
type Add = (x: number, y: number) => number
let add: Add = (x, y) => x + y
// 2.函数返回值类型声明:
let sub : ((x:number,y:number) => number) = (a,b) => a - b

// 3.函数可选参数:
// 可选参数必须配置在参数列表的最后面(这和大部分编程语言一致)
let mul: (x:number, y?:number) => number = (a,b) => b ? a * b : a * a

// 4.函数默认参数:
let div: (x:number, y:number) => number = (a,b = 1) => a / b

// 5.可变参数:
let sum: (...args: number[]) => number = (...args) => args.reduce((pre, cur) => pre + cur, 0)

// 对象类型:
type Person = {
  name: string,           // 必选属性
  age: number,            // 必选属性
  sex?: string,           // 可选属性
  [propName: string]: any // 任意属性
}