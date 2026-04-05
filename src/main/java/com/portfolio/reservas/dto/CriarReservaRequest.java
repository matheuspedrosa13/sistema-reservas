package com.portfolio.reservas.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public record CriarReservaRequest(
    @NotNull Long salaId,
    @NotBlank String solicitante,
    @NotBlank @Email String emailSolicitante,
    @NotBlank String titulo,
    String descricao,
    @NotNull LocalDateTime inicio,
    @NotNull LocalDateTime fim
) {}
