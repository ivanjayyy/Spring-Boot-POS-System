package com.ijse.gdse73.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class OrderDTO {
    private String id;
    private String customerId;
    private String date;
    private Double total;
    private List<OrderItemDTO> items;
}
