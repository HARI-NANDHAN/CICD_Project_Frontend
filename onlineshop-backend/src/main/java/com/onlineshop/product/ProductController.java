package com.onlineshop.product;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {
    private final ProductRepository repo;
    
    public ProductController(ProductRepository repo) { 
        this.repo = repo; 
    }

    @GetMapping 
    public List<Product> all() { 
        return repo.findAll(); 
    }
    
    @GetMapping("/category/{cat}") 
    public List<Product> byCategory(@PathVariable String cat) {
        return repo.findByCategory(cat);
    }
    
    @GetMapping("/{id}")
    public Product getById(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }
}
