struct Calculator;
impl Calculator {
    fn add(a:i32,b:i32)->i32 { a+b }
    fn multiply(a:i32,b:i32)->i32 { a*b }
}

struct Person { name:String, age:i32 }
impl Person {
    fn new(name:String, age:i32)->Self{ Self{name, age} }
    fn greeting(&self)->String{ format!("Hello, {} age {}",self.name,self.age) }
}

struct LoopDemo;
impl LoopDemo {
    fn run(&self){
        for i in 0..5 {
            let mut j=0;
            while j<5{
                print!("{} ",i+j);
                j+=1;
            }
            println!();
        }
    }
}

struct Factorial;
impl Factorial {
    fn compute(&self,n:i32)->i32{
        let mut result=1;
        for i in 2..=n { result*=i; }
        result
    }
}

struct PrimeCheck;
impl PrimeCheck {
    fn is_prime(&self,n:i32)->bool{
        if n<=1 { return false }
        for i in 2..=((n as f64).sqrt() as i32) { if n%i==0 { return false; } }
        true
    }
}
/*
     YOU WORKED SO HARD
     GOT SO FAR IN THE END
     IT DOESN'T MATTER hehehe
    
 */

struct ArrayOps;
impl ArrayOps {
    fn reverse(&self,arr:&mut Vec<i32>){
        let mut i=0; let mut j=arr.len()-1;
        while i<j {
            arr.swap(i,j);
            i+=1; j-=1;
        }
    }
    fn print(&self,arr:&Vec<i32>){
        for val in arr { print!("{} ",val); }
        println!();
    }
}

struct StringTransformer;
impl StringTransformer {
    fn to_upper(&self,s:&str)->String{ s.to_uppercase() }
    fn reverse(&self,s:&str)->String{ s.chars().rev().collect() }
}

fn main(){
    let calc=Calculator;
    for i in 0..10{
        println!("Sum: {}",calc.add(i,i*2));
        println!("Multiply: {}",calc.multiply(i,i+3));
    }
    let names=["Alice","Bob","Charlie","Dave","Eve"];
    for &name in &names{
        let p=Person::new(name.to_string(),20+name.len() as i32);
        println!("{}",p.greeting());
    }
    let demo=LoopDemo;
    demo.run();
    let f=Factorial;
    println!("Factorial of 5: {}",f.compute(5));
    let pc=PrimeCheck;
    for i in 1..=20{ println!("{} prime? {}",i,pc.is_prime(i)); }
    let ops=ArrayOps;
    let mut arr=vec![1,2,3,4,5];
    ops.reverse(&mut arr);
    ops.print(&arr);
    let st=StringTransformer;
    println!("{}",st.to_upper("hello world"));
    println!("{}",st.reverse("abcdef"));
}
