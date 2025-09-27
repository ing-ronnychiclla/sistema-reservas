import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import ReservaForm from './components/ReservaForm';
import ReservaList from './components/ReservaList';
import Navbar from './components/Navbar';
import ReservaService from './services/reservaService';  // ← IMPORTAR el servicio
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

function App() {
  const [reservas, setReservas] = useState([]);
  const [reservaEdit, setReservaEdit] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  // ✅ PUNTO 7: Cargar datos al iniciar (conexión automática)
  useEffect(() => {
    loadReservas(); // ← LLAMADA AL BACKEND al cargar la página
  }, []);

  // ✅ PUNTO 8: Función que CONECTA con el backend
  const loadReservas = async () => {
    try {
      const data = await ReservaService.getAllReservas();   // ← LLAMADA HTTP
      setReservas(data);     // ← ACTUALIZAR React con datos del backend
    } catch (error) {
      showAlert('Error cargando reservas: ' + error.message, 'danger');
    }
  };

  const showAlert = (message, type = 'success') => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 5000);
  };

  // ✅ PUNTO 9: Crear reserva (ENVÍO al backend)
  const handleCreateReserva = async (reservaData) => {
    try {
      await ReservaService.createReserva(reservaData);  // ← ENVÍO HTTP
      await loadReservas();  // ← RECARGAR datos del backend
      showAlert('Reserva creada exitosamente!');
      return true;
    } catch (error) {
      showAlert('Error creando reserva: ' + error.message, 'danger');
      return false;
    }
  };

  const handleUpdateReserva = async (id, reservaData) => {
    try {
      await ReservaService.updateReserva(id, reservaData);
      await loadReservas();
      showAlert('Reserva actualizada exitosamente!');
      setReservaEdit(null);
      return true;
    } catch (error) {
      showAlert('Error actualizando reserva: ' + error.message, 'danger');
      return false;
    }
  };

  const handleDeleteReserva = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reserva?')) {
      try {
        await ReservaService.deleteReserva(id);
        await loadReservas();
        showAlert('Reserva eliminada exitosamente!');
      } catch (error) {
        showAlert('Error eliminando reserva: ' + error.message, 'danger');
      }
    }
  };

  const handleEditReserva = (reserva) => {
    setReservaEdit(reserva);
  };

  const handleCancelEdit = () => {
    setReservaEdit(null);
  };

  const handleSubmit = async (id, reservaData) => {
    if (id) {
      return await handleUpdateReserva(id, reservaData);
    } else {
      return await handleCreateReserva(reservaData);
    }
  };

  return (
    // ... tu JSX que usa los datos de 'reservas'
    <div className="App">
      <Navbar />
      
      <Container fluid className="mt-4">
        {alert.show && (
          <Alert variant={alert.type} className="mb-3">
            {alert.message}
          </Alert>
        )}
        
        <Row>
          <Col lg={4} className="mb-4">
            <ReservaForm 
              onSubmit={handleSubmit}   // ← ESTA FUNCIÓN CONECTA CON EL BACKEND
              reservaEdit={reservaEdit}
              onCancelEdit={handleCancelEdit}
            />
          </Col>
          
          <Col lg={8}>
            <ReservaList 
              reservas={reservas}
              onEdit={handleEditReserva}
              onDelete={handleDeleteReserva}
              onRefresh={loadReservas}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;