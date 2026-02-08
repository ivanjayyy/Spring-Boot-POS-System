package com.ijse.gdse73.backend.service.custom.impl;

import com.ijse.gdse73.backend.dto.ItemDTO;
import com.ijse.gdse73.backend.entity.Item;
import com.ijse.gdse73.backend.repository.ItemRepository;
import com.ijse.gdse73.backend.service.custom.ItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ItemServiceImpl implements ItemService {
    private final ItemRepository itemRepository;

    @Override
    public void saveItem(ItemDTO itemDTO) {
        itemRepository.save(new Item(
                itemDTO.getId(),
                itemDTO.getName(),
                itemDTO.getQty(),
                itemDTO.getPrice()
        ));
    }

    @Override
    public void updateItem(ItemDTO itemDTO) {
        itemRepository.save(new Item(
                itemDTO.getId(),
                itemDTO.getName(),
                itemDTO.getQty(),
                itemDTO.getPrice()
        ));
    }

    @Override
    public void deleteItem(String id) {
        itemRepository.deleteById(id);
    }

    @Override
    public List<ItemDTO> getAllItems() {
        return itemRepository.findAll().stream()
                .map(item -> new ItemDTO(
                        item.getId(),
                        item.getName(),
                        item.getQty(),
                        item.getPrice()
                ))
                .toList();
    }

    @Override
    public ItemDTO getItemById(String id) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found: " + id));
        return new ItemDTO(item.getId(), item.getName(), item.getQty(), item.getPrice());
    }

    @Override
    @Transactional
    public void reduceStock(String itemId, int qty) {
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found: " + itemId));
        if (item.getQty() < qty) {
            throw new RuntimeException("Insufficient stock for item: " + item.getName());
        }
        item.setQty(item.getQty() - qty);
        itemRepository.save(item);
    }
}
