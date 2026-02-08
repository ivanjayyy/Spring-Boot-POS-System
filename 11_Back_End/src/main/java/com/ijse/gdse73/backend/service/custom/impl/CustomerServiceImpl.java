package com.ijse.gdse73.backend.service.custom.impl;

import com.ijse.gdse73.backend.dto.CustomerDTO;
import com.ijse.gdse73.backend.entity.Customer;
import com.ijse.gdse73.backend.repository.CustomerRepository;
import com.ijse.gdse73.backend.service.custom.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

// have @Component
@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {
    private final CustomerRepository customerRepository;

    @Override
    public void saveCustomer(CustomerDTO customerDTO){
        customerRepository.save(
                new Customer(
                        customerDTO.getId(),
                        customerDTO.getName(),
                        customerDTO.getAddress()
                )
        );
    }

    @Override
    public void updateCustomer(CustomerDTO customerDTO) {
        customerRepository.save(
                new Customer(
                        customerDTO.getId(),
                        customerDTO.getName(),
                        customerDTO.getAddress()
                )
        );
    }

    @Override
    public void deleteCustomer(String id) {
        customerRepository.deleteById(id);
    }

    @Override
    public List<CustomerDTO> getAllCustomers() {
        return customerRepository.findAll()
                .stream()
                .map(customer -> new CustomerDTO(
                        customer.getId(),
                        customer.getName(),
                        customer.getAddress()
                ))
                .toList();
    }


}
