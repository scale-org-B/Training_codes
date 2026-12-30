public class PatternSwitchDemo {

    static void process(Object obj) {

        switch (obj) {

            case String s ->
                    System.out.println("String: " + s.toUpperCase());

            case Integer i ->
                    System.out.println("Integer x10: " + i * 10);

            default ->
                    System.out.println("Unknown type");
        }
    }

    public static void main(String[] args) {

        process("hello");
        process(10);
        process(10.5);
        process(true);
    }
}