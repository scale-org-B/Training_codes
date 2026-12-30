public class BinarySearch {

    static int binarySearch(int[] arr, int key) {

        int low = 0;
        int high = arr.length - 1;

        while (low <= high) {

            int mid = (low + high) / 2;

            if (arr[mid] == key)
                return mid;

            if (arr[mid] < key)
                low = mid + 1;
            else
                high = mid - 1;
        }

        return -1;
    }

    public static void main(String[] args) {

        int[] arr = {2, 3, 4, 5, 8};

        int key = 5;

        int result = binarySearch(arr, key);

        if (result != -1)
            System.out.println(key + " found at index " + result);
        else
            System.out.println(key + " not found");
    }
}