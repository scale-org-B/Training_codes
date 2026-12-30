class Node {
    int val;
    Node left, right;

    Node(int val) {
        this.val = val;
    }
}

public class BinaryTree {

    // Inorder traversal
    static void inorder(Node root) {
        if (root == null)
            return;

        inorder(root.left);
        System.out.print(root.val + " ");
        inorder(root.right);
    }

    public static void main(String[] args) {

        Node root = new Node(10);

        root.left = new Node(5);
        root.right = new Node(20);

        root.left.left = new Node(3);
        root.left.right = new Node(7);

        root.right.left = new Node(15);
        root.right.right = new Node(25);

        System.out.println("Inorder Traversal:");
        inorder(root);
    }
}