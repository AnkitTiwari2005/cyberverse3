public class App {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        for (int i = 0; i < 10; i++) {
            System.out.println("Sum: " + calc.add(i, i*2));
            System.out.println("Multiply: " + calc.multiply(i, i+3));
        }
        String[] names = {"Alice", "Bob", "Charlie", "Dave", "Eve"};
        for (String name : names) {
            Person p = new Person(name, 20 + name.length());
            System.out.println(p.getGreeting());
        }
        LoopDemo demo = new LoopDemo();
        demo.runLoops();
        Factorial f = new Factorial();
        System.out.println("Factorial of 5: " + f.compute(5));
        PrimeCheck pc = new PrimeCheck();
        for (int i = 1; i <= 20; i++) {
            System.out.println(i + " prime? " + pc.isPrime(i));
        }
        ArrayOps ops = new ArrayOps();
        int[] arr = {1,2,3,4,5};
        ops.reverse(arr);
        ops.printArray(arr);
        StringTransformer st = new StringTransformer();
        System.out.println(st.toUpper("hello world"));
        System.out.println(st.reverse("abcdef"));
    }
}

class Calculator {
    public int add(int a, int b) {
        return a + b;
    }
    /*
     I am a square, but not a cube,
    Four times four, I make my move.
    Count me right and you’ll agree,
    What number am I? Easy as can be!
    answer to this is the key-
     */
    public int multiply(int a, int b) {
        return a * b;
    }
}

class Person {
    private String name;
    private int age;
    public Person(String n, int a) {
        name = n;
        age = a;
    }
    public String getGreeting() {
        return "Hello, " + name + " age " + age;
    }
}
/*
 ask, you pause, your brain takes flight,
Thinking so hard… you got it, right?
Who am I teasing, just for fun?
 */
class LoopDemo {
    public void runLoops() {
        for (int i = 0; i < 5; i++) {
            int j = 0;
            while (j < 5) {
                System.out.print((i+j) + " ");
                j++;
            }
            System.out.println();
        }
    }
}

class Factorial {
    public int compute(int n) {
        int result = 1;
        for (int i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
}

class PrimeCheck {
    public boolean isPrime(int n) {
        if (n <= 1) return false;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
}

class ArrayOps {
    public void reverse(int[] arr) {
        int i = 0, j = arr.length - 1;
        while (i < j) {
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            i++;
            j--;
        }
    }
    public void printArray(int[] arr) {
        for (int val : arr) System.out.print(val + " ");
        System.out.println();
    }
}

class StringTransformer {
    public String toUpper(String s) {
        return s.toUpperCase();
    }
    public String reverse(String s) {
        StringBuilder sb = new StringBuilder();
        for (int i = s.length() - 1; i >= 0; i--) sb.append(s.charAt(i));
        return sb.toString();
    }
}
