package com.example.assignment.service;

import com.example.assignment.model.Order;
import com.example.assignment.model.Product;
import com.example.assignment.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductService productService;

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public Order getOrderByOrderId(String orderId) {
        return orderRepository.findByOrderId(orderId);
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public List<Order> getOrdersByStatus(String status) {
        return orderRepository.findByStatus(status);
    }

    public Order createOrder(Order order) {
        // Generate unique order ID
        String orderId = "ORD-" + System.currentTimeMillis();
        order.setOrderId(orderId);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("pending");

        // Update product stock
        try {
            productService.updateStock(order.getProductId(), order.getQuantity());
        } catch (RuntimeException e) {
            throw new RuntimeException("Failed to create order: " + e.getMessage());
        }

        return orderRepository.save(order);
    }

    public Order updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setStatus(status);
        
        if (status.equals("delivered")) {
            order.setDeliveryDate(LocalDateTime.now());
        }
        
        return orderRepository.save(order);
    }

    public Order updateOrder(Long id, Order orderDetails) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setStatus(orderDetails.getStatus());
        order.setAddress(orderDetails.getAddress());
        order.setNotes(orderDetails.getNotes());
        
        if (orderDetails.getStatus().equals("delivered") && order.getDeliveryDate() == null) {
            order.setDeliveryDate(LocalDateTime.now());
        }
        
        return orderRepository.save(order);
    }

    public void cancelOrder(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (!order.getStatus().equals("delivered")) {
            // Restore product stock
            Product product = productService.getProductById(order.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            product.setStock(product.getStock() + order.getQuantity());
            product.setSold(product.getSold() - order.getQuantity());
            productService.updateProduct(product.getId(), product);
            
            order.setStatus("cancelled");
            orderRepository.save(order);
        } else {
            throw new RuntimeException("Cannot cancel delivered order");
        }
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}
