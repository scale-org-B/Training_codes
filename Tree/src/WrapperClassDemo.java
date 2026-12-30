public class WrapperClassDemo {
    public static void main(String[] args) {

        // Autoboxing: primitive to wrapper
        int primitiveInt = 10;
        Integer wrappedInt = primitiveInt;  // compiler converts automatically

        System.out.println("Primitive int value: " + primitiveInt);
        System.out.println("Wrapped Integer object: " + wrappedInt);

        // Explicit creation of wrapper object
        Integer objInt = Integer.valueOf(25);

        // Unboxing: wrapper to primitive
        int unboxedInt = objInt;   // compiler converts automatically

        System.out.println("Wrapper Integer object: " + objInt);
        System.out.println("Unboxed int value: " + unboxedInt);
    }
}