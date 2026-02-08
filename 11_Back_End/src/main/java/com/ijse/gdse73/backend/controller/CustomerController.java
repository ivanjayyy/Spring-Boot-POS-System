package com.ijse.gdse73.backend.controller;

import com.ijse.gdse73.backend.dto.CustomerDTO;
import com.ijse.gdse73.backend.service.custom.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor // from Lombok (for auto constructor injection)
@RequestMapping("api/v1/customer")
@CrossOrigin
public class CustomerController {
    private final CustomerService customerServiceImpl;

//    @Autowired // not required for constructor injection
//    public CustomerController(CustomerService customerService) {
//        this.customerService = customerService;
//    }

    @PostMapping
    public void saveCustomer(@RequestBody CustomerDTO customerDTO){
        customerServiceImpl.saveCustomer(customerDTO);
    }

    @PutMapping
    public void updateCustomer(@RequestBody CustomerDTO customerDTO) {
        customerServiceImpl.updateCustomer(customerDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteCustomer(@PathVariable String id) {
        customerServiceImpl.deleteCustomer(id);
    }

    @GetMapping
    public List<CustomerDTO> getAllCustomers(){
        return customerServiceImpl.getAllCustomers();
    }

}
