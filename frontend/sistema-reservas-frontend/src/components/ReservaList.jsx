import React from 'react';
import { Card, Table, Button, Badge, ButtonGroup } from 'react-bootstrap';

const ReservaList = ({ reservas, onEdit, onDelete, onRefresh }) => {
  
  const formatFecha = (fechaString) => {
    const fecha = new Date(fechaString);
    return fecha.toLocaleString('es-ES');
  };

  const getEstadoVariant = (estado) => {
    switch (estado) {
      case 'CONFIRMADA': return 'success';
      case 'PENDIENTE': return 'warning';
      case 'CANCELADA': return 'danger';
      default: return 'secondary';
    }
  };

  if (reservas.length === 0) {
    return (
      <Card>
        <Card.Header>
          <div className="d-flex justify-content-between align-items-center">
            <h5>Lista de Reservas</h5>
            <Button variant="outline-primary" size="sm" onClick={onRefresh}>
              Actualizar
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          <p className="text-muted text-center">No hay reservas registradas</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h5>Lista de Reservas ({reservas.length})</h5>
          <Button variant="outline-primary" size="sm" onClick={onRefresh}>
            Actualizar
          </Button>
        </div>
      </Card.Header>
      <Card.Body className="p-0">
        <Table responsive striped hover>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Email</th>
              <th>Fecha</th>
              <th>Personas</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map((reserva) => (
              <tr key={reserva.id}>
                <td>
                  <strong>{reserva.nombreCliente}</strong>
                  <br />
                  <small className="text-muted">{reserva.telefono}</small>
                </td>
                <td>{reserva.email}</td>
                <td>
                  <small>{formatFecha(reserva.fechaReserva)}</small>
                </td>
                <td>
                  <Badge bg="primary">{reserva.numeroPersonas}</Badge>
                </td>
                <td>
                  <Badge bg={getEstadoVariant(reserva.estado)}>
                    {reserva.estado}
                  </Badge>
                </td>
                <td>
                  <ButtonGroup size="sm">
                    <Button 
                      variant="outline-warning" 
                      onClick={() => onEdit(reserva)}
                    >
                      Editar
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      onClick={() => onDelete(reserva.id)}
                    >
                      Eliminar
                    </Button>
                  </ButtonGroup>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default ReservaList;