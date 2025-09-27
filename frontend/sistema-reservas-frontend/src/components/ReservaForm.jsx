import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';

const ReservaForm = ({ onSubmit, reservaEdit, onCancelEdit }) => {
  const [formData, setFormData] = useState({
    nombreCliente: '',
    email: '',
    telefono: '',
    fechaReserva: '',
    numeroPersonas: 1,
    comentarios: '',
    estado: 'PENDIENTE'
  });

  // Si estamos editando, cargar los datos
  useEffect(() => {
    if (reservaEdit) {
      // Formatear fecha para el input datetime-local
      const fecha = new Date(reservaEdit.fechaReserva);
      const fechaFormateada = fecha.toISOString().slice(0, 16);
      
      setFormData({
        ...reservaEdit,
        fechaReserva: fechaFormateada
      });
    } else {
      // Reset form
      setFormData({
        nombreCliente: '',
        email: '',
        telefono: '',
        fechaReserva: '',
        numeroPersonas: 1,
        comentarios: '',
        estado: 'PENDIENTE'
      });
    }
  }, [reservaEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ✅ PUNTO CLAVE: Cuando haces submit del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formData.nombreCliente || !formData.email || !formData.fechaReserva) {
      alert('Por favor complete los campos requeridos');
      return;
    }

    // 📦 Tus datos YA están listos en formData
    const success = await onSubmit(reservaEdit ? reservaEdit.id : null, formData);
    //                                                              │
    //                                                              └───🚀 ESTA ES LA CONEXIÓN-(Tus datos del formulario viajan aquí)
    if (success && !reservaEdit) {
      // Limpiar formulario después de crear
      setFormData({
        nombreCliente: '',
        email: '',
        telefono: '',
        fechaReserva: '',
        numeroPersonas: 1,
        comentarios: '',
        estado: 'PENDIENTE'
      });
    }
  };

  return (
    <Card>
      <Card.Header>
        <h5>{reservaEdit ? 'Editar Reserva' : 'Nueva Reserva'}</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nombre del Cliente *</Form.Label>
            <Form.Control
              type="text"
              name="nombreCliente"
              value={formData.nombreCliente}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Teléfono</Form.Label>
                <Form.Control
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Fecha y Hora *</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="fechaReserva"
                  value={formData.fechaReserva}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Número de Personas</Form.Label>
                <Form.Select
                  name="numeroPersonas"
                  value={formData.numeroPersonas}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Comentarios</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="comentarios"
              value={formData.comentarios}
              onChange={handleChange}
            />
          </Form.Group>

          {reservaEdit && (
            <Form.Group className="mb-3">
              <Form.Label>Estado</Form.Label>
              <Form.Select
                name="estado"
                value={formData.estado}
                onChange={handleChange}
              >
                <option value="PENDIENTE">Pendiente</option>
                <option value="CONFIRMADA">Confirmada</option>
                <option value="CANCELADA">Cancelada</option>
              </Form.Select>
            </Form.Group>
          )}

          <div className="d-grid gap-2">
            <Button variant="primary" type="submit">
              {reservaEdit ? 'Actualizar Reserva' : 'Crear Reserva'}
            </Button>
            {reservaEdit && (
              <Button variant="secondary" onClick={onCancelEdit}>
                Cancelar Edición
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default ReservaForm;