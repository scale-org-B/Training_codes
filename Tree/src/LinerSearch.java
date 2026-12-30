public class LinerSearch {
    public static void main(String[] args) {

        int[] arr = {10, 25, 30, 45, 50};
        int key = 30;

        int result = -1;

        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == key) {
                result = i;
                break;
            }
        }

        if (result != -1)
            System.out.println(key + " found at index " + result);
        else
            System.out.println(key + " not found");
    }
}