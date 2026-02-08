package com.ijse.gdse73.backend.controller;

import com.ijse.gdse73.backend.dto.ItemDTO;
import com.ijse.gdse73.backend.service.custom.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1/item")
@CrossOrigin
public class ItemController {
    private final ItemService itemServiceImpl;

    @PostMapping
    public void saveItem(@RequestBody ItemDTO itemDTO){
        itemServiceImpl.saveItem(itemDTO);
    }

    @PutMapping
    public void updateItem(@RequestBody ItemDTO itemDTO) {
        itemServiceImpl.updateItem(itemDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable String id) {
        itemServiceImpl.deleteItem(id);
    }

    @GetMapping
    public List<ItemDTO> getAllItems(){
        return itemServiceImpl.getAllItems();
    }

}
