package com.finance.manager.service;

import com.finance.manager.dto.DashboardSummary;
import com.finance.manager.dto.TransactionRequest;
import com.finance.manager.entity.CategoryType;
import com.finance.manager.entity.TransactionRecord;
import com.finance.manager.repository.TransactionRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public List<TransactionRecord> findAll() {
        return transactionRepository.findAll()
                .stream()
                .sorted((a, b) -> b.getTransactionDate().compareTo(a.getTransactionDate()))
                .toList();
    }

    public TransactionRecord create(TransactionRequest request) {
        TransactionRecord record = new TransactionRecord();
        applyRequest(record, request);
        return transactionRepository.save(record);
    }

    public TransactionRecord update(Long id, TransactionRequest request) {
        TransactionRecord record = transactionRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("记录不存在，id=" + id));
        applyRequest(record, request);
        return transactionRepository.save(record);
    }

    public void delete(Long id) {
        if (!transactionRepository.existsById(id)) {
            throw new EntityNotFoundException("记录不存在，id=" + id);
        }
        transactionRepository.deleteById(id);
    }

    public DashboardSummary getSummary() {
        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpense = BigDecimal.ZERO;
        for (TransactionRecord record : transactionRepository.findAll()) {
            if (record.getType() == CategoryType.INCOME) {
                totalIncome = totalIncome.add(record.getAmount());
            } else {
                totalExpense = totalExpense.add(record.getAmount());
            }
        }
        BigDecimal balance = totalIncome.subtract(totalExpense);
        return new DashboardSummary(totalIncome, totalExpense, balance);
    }

    private void applyRequest(TransactionRecord record, TransactionRequest request) {
        record.setCategory(request.getCategory());
        record.setType(request.getType());
        record.setAmount(request.getAmount());
        record.setTransactionDate(request.getTransactionDate());
        record.setNote(request.getNote());
    }
}
