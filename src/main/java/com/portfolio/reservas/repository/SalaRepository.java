package com.portfolio.reservas.repository;

import com.portfolio.reservas.model.Sala;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SalaRepository extends JpaRepository<Sala, Long> {
    List<Sala> findByStatus(Sala.StatusSala status);
}
