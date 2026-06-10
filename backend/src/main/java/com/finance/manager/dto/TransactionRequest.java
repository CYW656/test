package com.finance.manager.dto;

import com.finance.manager.entity.CategoryType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
public class TransactionRequest {

    @NotBlank(message = "分类不能为空")
    private String category;

    @NotNull(message = "类型不能为空")
    private CategoryType type;

    @NotNull(message = "金额不能为空")
    @DecimalMin(value = "0.01", message = "金额必须大于0")
    private BigDecimal amount;

    @NotNull(message = "交易日期不能为空")
    private LocalDate transactionDate;

    private String note;
}
