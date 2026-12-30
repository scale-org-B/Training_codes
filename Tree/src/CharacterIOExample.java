import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

public class CharacterIOExample {
    public static void main(String[] args) throws IOException {

        FileWriter writer = new FileWriter("data.txt");

        writer.write("Hello, Java!");
        writer.write("\nCharacter Input and Output");

        writer.close();

        FileReader reader = new FileReader("data.txt");

        int ch;

        while ((ch = reader.read()) != -1) {
            System.out.print((char) ch);
        }

        reader.close();
    }
}