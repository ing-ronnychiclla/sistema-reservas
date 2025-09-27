package com.cibertec.sistema_reservas.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reservas")
public class Reserva {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nombre_cliente", nullable = false)
    private String nombreCliente;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String telefono;

    @Column(name = "fecha_reserva", nullable = false)
    private LocalDateTime fechaReserva;

    @Column(name = "numero_personas", nullable = false)
    private Integer numeroPersonas;

    private String comentarios;

    @Column(nullable = false)
    private String estado = "PENDIENTE";

    // Constructor vacío (OBLIGATORIO para JPA)
    public Reserva() {}

    // Constructor con parámetros
    public Reserva(String nombreCliente, String email, String telefono,
                   LocalDateTime fechaReserva, Integer numeroPersonas,
                   String comentarios, String estado) {
        this.nombreCliente = nombreCliente;
        this.email = email;
        this.telefono = telefono;
        this.fechaReserva = fechaReserva;
        this.numeroPersonas = numeroPersonas;
        this.comentarios = comentarios;
        this.estado = estado;
    }

    // GETTERS Y SETTERS (OBLIGATORIOS)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombreCliente() { return nombreCliente; }
    public void setNombreCliente(String nombreCliente) { this.nombreCliente = nombreCliente; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }

    public LocalDateTime getFechaReserva() { return fechaReserva; }
    public void setFechaReserva(LocalDateTime fechaReserva) { this.fechaReserva = fechaReserva; }

    public Integer getNumeroPersonas() { return numeroPersonas; }
    public void setNumeroPersonas(Integer numeroPersonas) { this.numeroPersonas = numeroPersonas; }

    public String getComentarios() { return comentarios; }
    public void setComentarios(String comentarios) { this.comentarios = comentarios; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}