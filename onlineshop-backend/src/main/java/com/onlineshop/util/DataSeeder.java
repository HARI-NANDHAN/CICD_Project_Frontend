package com.onlineshop.util;

import com.onlineshop.product.Product;
import com.onlineshop.product.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {
    private final ProductRepository productRepo;
    
    public DataSeeder(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }
    
    @Override
    public void run(String... args) throws Exception {
        if (productRepo.count() == 0) {
            // Electronics
            productRepo.save(Product.builder()
                .name("iPhone 15 Pro")
                .description("Latest iPhone with advanced camera system")
                .price(new BigDecimal("999.99"))
                .category("Electronics")
                .imageUrl("https://example.com/iphone15.jpg")
                .stock(50)
                .brand("Apple")
                .color("Space Black")
                .build());
                
            productRepo.save(Product.builder()
                .name("Samsung Galaxy S24")
                .description("Premium Android smartphone")
                .price(new BigDecimal("899.99"))
                .category("Electronics")
                .imageUrl("https://example.com/galaxy-s24.jpg")
                .stock(30)
                .brand("Samsung")
                .color("Titanium Gray")
                .build());
                
            // Clothing
            productRepo.save(Product.builder()
                .name("Nike Air Max 270")
                .description("Comfortable running shoes")
                .price(new BigDecimal("150.00"))
                .category("Clothing")
                .imageUrl("https://example.com/nike-airmax.jpg")
                .stock(100)
                .brand("Nike")
                .color("White")
                .size("10")
                .build());
                
            productRepo.save(Product.builder()
                .name("Levi's 501 Jeans")
                .description("Classic straight-fit jeans")
                .price(new BigDecimal("89.99"))
                .category("Clothing")
                .imageUrl("https://example.com/levis-501.jpg")
                .stock(75)
                .brand("Levi's")
                .color("Blue")
                .size("32")
                .build());
                
            // Books
            productRepo.save(Product.builder()
                .name("The Great Gatsby")
                .description("Classic American novel")
                .price(new BigDecimal("12.99"))
                .category("Books")
                .imageUrl("https://example.com/great-gatsby.jpg")
                .stock(200)
                .brand("Scribner")
                .build());
        }
    }
}
