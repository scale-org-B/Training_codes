// Abstraction
abstract class Event {
    private String eventName; // Encapsulation

    public Event(String eventName) {
        this.eventName = eventName;
    }

    // Getter (Encapsulation)
    public String getEventName() {
        return eventName;
    }

    // Setter (Encapsulation)
    public void setEventName(String eventName) {
        this.eventName = eventName;
    }

    // Abstract method (Abstraction)
    abstract void conductEvent();
}

// Concrete Class
class Conference extends Event {

    public Conference(String eventName) {
        super(eventName);
    }

    @Override
    void conductEvent() {
        System.out.println(getEventName() + " is being conducted.");
    }
}

public class AbstrationEncapculationDemo {
    public static void main(String[] args) {

        // Abstraction: Reference of abstract class
        Event event = new Conference("Java Summit 2026");

        // Encapsulation: Accessing private data through getter
        System.out.println("Event Name: " + event.getEventName());

        // Calling abstract method implementation
        event.conductEvent();

        // Encapsulation: Updating data through setter
        event.setEventName("Spring Boot Conference");

        System.out.println("\nUpdated Event Name: "
                + event.getEventName());

        event.conductEvent();
    }
}