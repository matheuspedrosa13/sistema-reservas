package com.portfolio.reservas.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;

public record CriarSalaRequest(
    @NotBlank String nome,
    @NotBlank String localizacao,
    @NotNull @Min(1) Integer capacidade,
    String recursos
) {}
