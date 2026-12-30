public class SealedClass{

    public static void main(String[] args) {

        Transaction t1 = new Credit();
        Transaction t2 = new Debit();

        System.out.println(t1);
        System.out.println(t2);
    }
}

sealed class Transaction permits Credit, Debit {
}
final class Credit extends Transaction {
    @Override
    public String toString() {
        return "Credit Transaction";
    }
}
final class Debit extends Transaction {
    @Override
    public String toString() {
        return "Debit Transaction";
    }
}
//final class FD extends Transaction {
//}
