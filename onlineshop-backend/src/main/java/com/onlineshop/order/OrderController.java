package com.onlineshop.order;

import com.onlineshop.user.User;
import com.onlineshop.user.UserRepository;
import com.onlineshop.product.Product;
import com.onlineshop.product.ProductRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository orderRepo;
    private final UserRepository userRepo;
    private final ProductRepository productRepo;
    
    public OrderController(OrderRepository orderRepo, UserRepository userRepo, ProductRepository productRepo) {
        this.orderRepo = orderRepo;
        this.userRepo = userRepo;
        this.productRepo = productRepo;
    }

    @PostMapping
    public Order createOrder(@RequestBody OrderReq orderReq) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String userEmail = auth.getName();
        User user = userRepo.findByEmail(userEmail).orElseThrow();
        
        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;
        
        for (OrderItemReq itemReq : orderReq.getItems()) {
            Product product = productRepo.findById(itemReq.getProductId()).orElseThrow();
            BigDecimal subtotal = product.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            
            OrderItem orderItem = OrderItem.builder()
                .product(product)
                .quantity(itemReq.getQuantity())
                .price(product.getPrice())
                .subtotal(subtotal)
                .build();
            
            orderItems.add(orderItem);
            totalAmount = totalAmount.add(subtotal);
        }
        
        Order order = Order.builder()
            .user(user)
            .totalAmount(totalAmount)
            .status(Order.OrderStatus.PENDING)
            .orderDate(LocalDateTime.now())
            .shippingAddress(orderReq.getShippingAddress())
            .city(orderReq.getCity())
            .notes(orderReq.getNotes())
            .build();
        
        order = orderRepo.save(order);
        
        for (OrderItem item : orderItems) {
            item.setOrder(order);
        }
        
        return order;
    }

    @GetMapping
    public List<Order> getMyOrders() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String userEmail = auth.getName();
        User user = userRepo.findByEmail(userEmail).orElseThrow();
        return orderRepo.findByUserOrderByOrderDateDesc(user);
    }

    @GetMapping("/{id}")
    public Order getOrderById(@PathVariable Long id) {
        return orderRepo.findById(id).orElse(null);
    }

    public static class OrderReq {
        private List<OrderItemReq> items;
        private String shippingAddress;
        private String city;
        private String notes;
        
        // Getters and setters
        public List<OrderItemReq> getItems() { return items; }
        public void setItems(List<OrderItemReq> items) { this.items = items; }
        public String getShippingAddress() { return shippingAddress; }
        public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }
        public String getCity() { return city; }
        public void setCity(String city) { this.city = city; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
    }

    public static class OrderItemReq {
        private Long productId;
        private Integer quantity;
        
        // Getters and setters
        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }
}
