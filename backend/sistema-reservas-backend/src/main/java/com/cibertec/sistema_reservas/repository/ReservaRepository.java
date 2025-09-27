package com.cibertec.sistema_reservas.repository;

import com.cibertec.sistema_reservas.model.Reserva;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ReservaRepository extends JpaRepository<Reserva, Long> {

    // Encuentra reservas por estado
    List<Reserva> findByEstado(String estado);

    // Encuentra reservas entre fechas
    List<Reserva> findByFechaReservaBetween(LocalDateTime inicio, LocalDateTime fin);

    // Encuentra reservas por email
    List<Reserva> findByEmail(String email);
}