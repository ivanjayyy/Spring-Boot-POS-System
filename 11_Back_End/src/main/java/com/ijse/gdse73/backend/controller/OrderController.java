package com.ijse.gdse73.backend.controller;

import com.ijse.gdse73.backend.dto.OrderDTO;
import com.ijse.gdse73.backend.service.custom.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1/order")
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public void placeOrder(@RequestBody OrderDTO orderDTO){
        orderService.placeOrder(orderDTO);
    }

    @GetMapping
    public List<OrderDTO> getOrderHistory(){
        return orderService.getOrderHistory();
    }
}
