package com.finance.manager.controller;

import com.finance.manager.dto.DashboardSummary;
import com.finance.manager.dto.TransactionRequest;
import com.finance.manager.entity.TransactionRecord;
import com.finance.manager.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<TransactionRecord> list() {
        return transactionService.findAll();
    }

    @PostMapping
    public TransactionRecord create(@Valid @RequestBody TransactionRequest request) {
        return transactionService.create(request);
    }

    @PutMapping("/{id}")
    public TransactionRecord update(@PathVariable Long id, @Valid @RequestBody TransactionRequest request) {
        return transactionService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        transactionService.delete(id);
    }

    @GetMapping("/summary")
    public DashboardSummary summary() {
        return transactionService.getSummary();
    }
}
