package com.cibertec.sistema_reservas.service;

import com.cibertec.sistema_reservas.model.Reserva;
import com.cibertec.sistema_reservas.repository.ReservaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ReservaService {

    @Autowired
    private ReservaRepository reservaRepository;     // ← INYECTA el Repository

    // Obtener todas las reservas
    public List<Reserva> obtenerTodasLasReservas() {    // ← SELECT * FROM reservas
        return reservaRepository.findAll();
    }

    // Obtener reserva por ID
    public Optional<Reserva> obtenerReservaPorId(Long id) {     // ← SELECT con WHERE id = ?
        return reservaRepository.findById(id);
    }

    // Crear nueva reserva
    public Reserva crearReserva(Reserva reserva) {
        return reservaRepository.save(reserva);     // ← INSERT en PostgreSQL
    }

    // Actualizar reserva existente
    public Reserva actualizarReserva(Long id, Reserva reservaActualizada) {
        return reservaRepository.findById(id)
                .map(reservaExistente -> {
                    reservaExistente.setNombreCliente(reservaActualizada.getNombreCliente());
                    reservaExistente.setEmail(reservaActualizada.getEmail());
                    reservaExistente.setTelefono(reservaActualizada.getTelefono());
                    reservaExistente.setFechaReserva(reservaActualizada.getFechaReserva());
                    reservaExistente.setNumeroPersonas(reservaActualizada.getNumeroPersonas());
                    reservaExistente.setComentarios(reservaActualizada.getComentarios());
                    reservaExistente.setEstado(reservaActualizada.getEstado());
                    return reservaRepository.save(reservaExistente);     // ← UPDATE
                })
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada con id: " + id));
    }

    // Eliminar reserva
    public void eliminarReserva(Long id) {
        reservaRepository.deleteById(id);   // ← DELETE
    }

    // Obtener reservas por estado
    public List<Reserva> obtenerReservasPorEstado(String estado) {
        return reservaRepository.findByEstado(estado);
    }
}
