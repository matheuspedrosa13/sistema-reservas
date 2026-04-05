package com.portfolio.reservas.service;

import com.portfolio.reservas.dto.CriarReservaRequest;
import com.portfolio.reservas.dto.CriarSalaRequest;
import com.portfolio.reservas.model.Reserva;
import com.portfolio.reservas.model.Sala;
import com.portfolio.reservas.repository.ReservaRepository;
import com.portfolio.reservas.repository.SalaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ReservaService {

    private final SalaRepository salaRepository;
    private final ReservaRepository reservaRepository;

    public ReservaService(SalaRepository salaRepository, ReservaRepository reservaRepository) {
        this.salaRepository = salaRepository;
        this.reservaRepository = reservaRepository;
    }

    @Transactional
    public Sala criarSala(CriarSalaRequest req) {
        var sala = new Sala();
        sala.setNome(req.nome());
        sala.setLocalizacao(req.localizacao());
        sala.setCapacidade(req.capacidade());
        sala.setRecursos(req.recursos());
        return salaRepository.save(sala);
    }

    public List<Sala> listarSalas() {
        return salaRepository.findAll();
    }

    public List<Sala> listarSalasDisponiveis() {
        return salaRepository.findByStatus(Sala.StatusSala.DISPONIVEL);
    }

    @Transactional
    public Reserva criarReserva(CriarReservaRequest req) {
        if (req.fim().isBefore(req.inicio()) || req.fim().isEqual(req.inicio())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Horário de fim deve ser após o início");
        }

        var sala = salaRepository.findById(req.salaId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sala não encontrada"));

        if (sala.getStatus() != Sala.StatusSala.DISPONIVEL) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Sala não está disponível");
        }

        var conflitos = reservaRepository.findConflitos(req.salaId(), req.inicio(), req.fim());
        if (!conflitos.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                "Já existe reserva neste horário para a sala selecionada");
        }

        var reserva = new Reserva();
        reserva.setSala(sala);
        reserva.setSolicitante(req.solicitante());
        reserva.setEmailSolicitante(req.emailSolicitante());
        reserva.setTitulo(req.titulo());
        reserva.setDescricao(req.descricao());
        reserva.setInicio(req.inicio());
        reserva.setFim(req.fim());
        return reservaRepository.save(reserva);
    }

    public List<Reserva> listarReservasDaSala(Long salaId) {
        return reservaRepository.findBySalaIdOrderByInicioAsc(salaId);
    }

    public List<Reserva> listarReservasDeSolicitante(String solicitante) {
        return reservaRepository.findBySolicitanteIgnoreCaseOrderByInicioAsc(solicitante);
    }

    @Transactional
    public Reserva cancelarReserva(Long id) {
        var reserva = reservaRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Reserva não encontrada"));
        reserva.setStatus(Reserva.StatusReserva.CANCELADA);
        return reservaRepository.save(reserva);
    }

    public List<Reserva> listarTodas() {
        return reservaRepository.findAll();
    }
}
