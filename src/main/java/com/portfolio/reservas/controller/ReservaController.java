package com.portfolio.reservas.controller;

import com.portfolio.reservas.dto.CriarReservaRequest;
import com.portfolio.reservas.dto.CriarSalaRequest;
import com.portfolio.reservas.model.Reserva;
import com.portfolio.reservas.model.Sala;
import com.portfolio.reservas.service.ReservaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
@Tag(name = "Reservas", description = "Sistema de reservas de salas corporativas")
public class ReservaController {

    private final ReservaService reservaService;

    public ReservaController(ReservaService reservaService) {
        this.reservaService = reservaService;
    }

    @PostMapping("/salas")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar sala")
    public Sala criarSala(@Valid @RequestBody CriarSalaRequest request) {
        return reservaService.criarSala(request);
    }

    @GetMapping("/salas")
    @Operation(summary = "Listar salas")
    public List<Sala> listarSalas() {
        return reservaService.listarSalas();
    }

    @GetMapping("/salas/disponiveis")
    @Operation(summary = "Listar salas disponíveis")
    public List<Sala> salasDisponiveis() {
        return reservaService.listarSalasDisponiveis();
    }

    @PostMapping("/reservas")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Criar reserva")
    public Reserva criarReserva(@Valid @RequestBody CriarReservaRequest request) {
        return reservaService.criarReserva(request);
    }

    @GetMapping("/reservas")
    @Operation(summary = "Listar todas as reservas")
    public List<Reserva> listarTodas() {
        return reservaService.listarTodas();
    }

    @GetMapping("/reservas/sala/{salaId}")
    @Operation(summary = "Reservas de uma sala")
    public List<Reserva> reservasDaSala(@PathVariable Long salaId) {
        return reservaService.listarReservasDaSala(salaId);
    }

    @GetMapping("/reservas/solicitante/{nome}")
    @Operation(summary = "Reservas por solicitante")
    public List<Reserva> reservasDeSolicitante(@PathVariable String nome) {
        return reservaService.listarReservasDeSolicitante(nome);
    }

    @PatchMapping("/reservas/{id}/cancelar")
    @Operation(summary = "Cancelar reserva")
    public Reserva cancelarReserva(@PathVariable Long id) {
        return reservaService.cancelarReserva(id);
    }
}
