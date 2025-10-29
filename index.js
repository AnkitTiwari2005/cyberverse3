class Calculator {
    add(a,b){ return a+b; }
    multiply(a,b){ return a*b; }
}

class Person {
    constructor(name,age){ this.name=name; this.age=age; }
    greeting(){ return `Hello, ${this.name} age ${this.age}`; }
}

class LoopDemo {
    run(){
        for(let i=0;i<5;i++){
            let j=0;
            while(j<5){ process.stdout.write(`${i+j} `); j++; }
            console.log();
        }
    }
}

class Factorial {
    compute(n){
        let result=1;
        for(let i=2;i<=n;i++) result*=i;
        return result;
    }
}

class PrimeCheck {
    isPrime(n){
        if(n<=1) return false;
        for(let i=2;i<=Math.sqrt(n);i++) if(n%i===0) return false;
        return true;
    }
}
/*
check line 63 of work.ts
*/


class ArrayOps {
    reverse(arr){
        let i=0,j=arr.length-1;
        while(i<j){
            [arr[i],arr[j]]=[arr[j],arr[i]];
            i++; j--;
        }
    }
    print(arr){ console.log(arr.join(' ')); }
}

class StringTransformer {
    toUpper(s){ return s.toUpperCase(); }
    reverse(s){ return s.split('').reverse().join(''); }
}

const calc=new Calculator();
for(let i=0;i<10;i++){
    console.log("Sum:",calc.add(i,i*2));
    console.log("Multiply:",calc.multiply(i,i+3));
}
const names=["Alice","Bob","Charlie","Dave","Eve"];
for(let name of names){
    const p=new Person(name,20+name.length);
    console.log(p.greeting());
}
const demo=new LoopDemo();
demo.run();
const f=new Factorial();
console.log("Factorial of 5:",f.compute(5));
const pc=new PrimeCheck();
for(let i=1;i<=20;i++) console.log(`${i} prime? ${pc.isPrime(i)}`);
const ops=new ArrayOps();
let arr=[1,2,3,4,5];
ops.reverse(arr);
ops.print(arr);
const st=new StringTransformer();
console.log(st.toUpper("hello world"));
console.log(st.reverse("abcdef"));
