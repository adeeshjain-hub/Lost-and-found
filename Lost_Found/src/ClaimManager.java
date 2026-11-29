import java.util.Scanner;

public class ClaimManager {

    private DAO dao;
    private Scanner sc;

    // Constructor
    public ClaimManager(DAO dao, Scanner sc) {
        this.dao = dao;
        this.sc = sc;
    }

    public void claim() {

        System.out.println("--- Welcome to Claim Manager ---");

        System.out.println("Enter proof of ownership:");
        String proof = sc.nextLine();

        System.out.println("Enter your user ID:");
        int userId = sc.nextInt();
        sc.nextLine(); // consume newline

        System.out.println("Enter your item name:");
        String itemName = sc.nextLine();

        System.out.println("Enter location at which the item was lost:");
        String location = sc.nextLine();

        Claim claim = new Claim(
                proof,
                userId,
                itemName,
                location,
                "Pending"
        );

        dao.addClaim(claim);
    }
}