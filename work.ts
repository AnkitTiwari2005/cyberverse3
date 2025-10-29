class Calculator {
    add(a:number,b:number):number{ return a+b; }
    multiply(a:number,b:number):number{ return a*b; }
}

class Person {
    name:string;
    age:number;
    constructor(name:string,age:number){ this.name=name; this.age=age; }
    greeting():string{ return `Hello, ${this.name} age ${this.age}`; }
}
// cipher -> setu
// to get key check line 35 of app.java
class LoopDemo {
    run():void{
        for(let i=0;i<5;i++){
            let j=0;
            while(j<5){ process.stdout.write(`${i+j} `); j++; }
            console.log();
        }
    }
}

class Factorial {
    compute(n:number):number{
        let result=1;
        for(let i=2;i<=n;i++) result*=i;
        return result;
    }
}

class PrimeCheck {
    isPrime(n:number):boolean{
        if(n<=1) return false;
        for(let i=2;i<=Math.sqrt(n);i++) if(n%i===0) return false;
        return true;
    }
}

class ArrayOps {
    reverse(arr:number[]):void{
        let i=0,j=arr.length-1;
        while(i<j){ [arr[i],arr[j]]=[arr[j],arr[i]]; i++; j--; }
    }
    print(arr:number[]):void{ console.log(arr.join(' ')); }
}

class StringTransformer {
    toUpper(s:string):string{ return s.toUpperCase(); }
    reverse(s:string):string{ return s.split('').reverse().join(''); }
}

const calc=new Calculator();
for(let i=0;i<10;i++){
    console.log("Sum:",calc.add(i,i*2));
    console.log("Multiply:",calc.multiply(i,i+3));
}

const names:string[]=["Alice","Bob","Charlie","Dave","Eve"];
for(let name of names){
    const p=new Person(name,20+name.length);
    console.log(p.greeting());
}
// cipher -> dy dryco
// to get key check line 55 of yolo
const demo=new LoopDemo();
demo.run();
const f=new Factorial();
console.log("Factorial of 5:",f.compute(5));
const pc=new PrimeCheck();
for(let i=1;i<=20;i++) console.log(`${i} prime? ${pc.isPrime(i)}`);
const ops=new ArrayOps();
let arr:number[]=[1,2,3,4,5];
ops.reverse(arr);
ops.print(arr);
const st=new StringTransformer();
console.log(st.toUpper("hello world"));
console.log(st.reverse("abcdef"));
