#include <iostream>
#include <vector>
#include <string>
#include <cmath>
using namespace std;

class Calculator {
public:
    int add(int a, int b) { return a+b; }
    int multiply(int a, int b) { return a*b; }
};

class Person {
    string name;
    int age;
public:
    Person(string n, int a) : name(n), age(a) {}
    string getGreeting() { return "Hello, " + name + " age " + to_string(age); }
};

class LoopDemo {
public:
    void runLoops() {
        for(int i=0;i<5;i++){
            int j=0;
            while(j<5){
                cout << (i+j) << " ";
                j++;
            }
            cout << endl;
        }
    }
};

class Factorial {
public:
    int compute(int n){
        int result=1;
        for(int i=2;i<=n;i++) result*=i;
        return result;
    }
};

class PrimeCheck {
public:
    bool isPrime(int n){
        if(n<=1) return false;
        for(int i=2;i<=sqrt(n);i++) if(n%i==0) return false;
        return true;
    }
};

class ArrayOps {
public:
/*
am two hands, but I’m not alive,
Count me right and I will thrive.
Double five is what I am,
What number am I? Take a wham!
answer to this is the key
*/
    void reverse(vector<int>& arr){
        int i=0,j=arr.size()-1;
        while(i<j){
            swap(arr[i],arr[j]);
            i++; j--;
        }
    }
    void printArray(vector<int>& arr){
        for(auto val:arr) cout << val << " ";
        cout << endl;
    }
};

class StringTransformer {
public:
    string toUpper(string s){
        for(char &c:s) if(c>='a'&&c<='z') c-=32;
        return s;
    }
    string reverse(string s){
        string res;
        for(int i=s.size()-1;i>=0;i--) res+=s[i];
        return res;
    }
};

int main(){
    Calculator calc;
    for(int i=0;i<10;i++){
        cout << "Sum: " << calc.add(i,i*2) << endl;
        cout << "Multiply: " << calc.multiply(i,i+3) << endl;
    }
    string names[]={"Alice","Bob","Charlie","Dave","Eve"};
    for(string name:names){
        Person p(name,20+name.size());
        cout << p.getGreeting() << endl;
    }
    LoopDemo demo;
    demo.runLoops();
    Factorial f;
    cout << "Factorial of 5: " << f.compute(5) << endl;
    PrimeCheck pc;
    for(int i=1;i<=20;i++) cout << i << " prime? " << pc.isPrime(i) << endl;
    ArrayOps ops;
    vector<int> arr={1,2,3,4,5};
    ops.reverse(arr);
    ops.printArray(arr);
    StringTransformer st;
    cout << st.toUpper("hello world") << endl;
    cout << st.reverse("abcdef") << endl;
}
