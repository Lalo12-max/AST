import React, { useState } from 'react';
import './App.css';

function App() {
  
  const [selectedTrip, setSelectedTrip] = useState(null);
  
  const [trips, setTrips] = useState([
    { 
      id: 1, 
      from: 'Madrid', 
      to: 'Barcelona', 
      date: '2023-06-15', 
      price: 25, 
      seats: 3, 
      driver: 'Carlos',
      licensePlate: 'ABC-1234',
      car: 'Toyota Corolla',
      driverPhoto: 'https://randomuser.me/api/portraits/men/1.jpg',
      carPhoto: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
      rating: 4.5
    },
    { 
      id: 2, 
      from: 'Valencia', 
      to: 'Sevilla', 
      date: '2023-06-16', 
      price: 30, 
      seats: 2, 
      driver: 'Ana',
      licensePlate: 'XYZ-5678',
      car: 'Honda Civic',
      driverPhoto: 'https://randomuser.me/api/portraits/women/2.jpg',
      carPhoto: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
      rating: 4.8
    },
    { 
      id: 3, 
      from: 'Bilbao', 
      to: 'Madrid', 
      date: '2023-06-17', 
      price: 22, 
      seats: 4, 
      driver: 'Miguel',
      licensePlate: 'DEF-9012',
      car: 'Volkswagen Golf',
      driverPhoto: 'https://randomuser.me/api/portraits/men/3.jpg',
      carPhoto: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
      rating: 4.2
    }
  ]);
  
  const [newTrip, setNewTrip] = useState({
    from: '',
    to: '',
    date: '',
    price: '',
    seats: '',
    driver: '',
    licensePlate: '',
    car: '',
    driverPhoto: 'https://randomuser.me/api/portraits/lego/1.jpg', 
    carPhoto: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60', 
    rating: 0
  });
  
  const [searchCriteria, setSearchCriteria] = useState({
    from: '',
    to: '',
    date: ''
  });
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTrip({...newTrip, [name]: value});
  };
  
  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchCriteria({...searchCriteria, [name]: value});
  };
  
  const addTrip = (e) => {
    e.preventDefault();
    const tripToAdd = {
      ...newTrip,
      id: trips.length + 1,
      price: parseFloat(newTrip.price),
      seats: parseInt(newTrip.seats),
      rating: 0 
    };
    setTrips([...trips, tripToAdd]);
    setNewTrip({
      from: '', 
      to: '', 
      date: '', 
      price: '', 
      seats: '', 
      driver: '',
      licensePlate: '',
      car: '',
      driverPhoto: 'https://randomuser.me/api/portraits/lego/1.jpg',
      carPhoto: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
      rating: 0
    });
  };
  
  const filteredTrips = trips.filter(trip => {
    return (
      (searchCriteria.from === '' || trip.from.toLowerCase().includes(searchCriteria.from.toLowerCase())) &&
      (searchCriteria.to === '' || trip.to.toLowerCase().includes(searchCriteria.to.toLowerCase())) &&
      (searchCriteria.date === '' || trip.date === searchCriteria.date)
    );
  });


  const renderStars = (rating) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  for (let i = 0; i < fullStars; i++) {
    stars.push(<span key={`star-${i}`} className="star">★</span>);
  }
  
  if (hasHalfStar) {
    stars.push(<span key="half-star" className="star half">★</span>);
  }
  
  const emptyStars = 5 - stars.length;
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<span key={`empty-star-${i}`} className="star empty">☆</span>);
  }
  
  return stars;
};


  
  const viewTripDetails = (trip) => {
    setSelectedTrip(trip);
  };

  
  const closeDetails = () => {
    setSelectedTrip(null);
  };

  return (
    <div className="App">
      <header className="App-header-custom">
        <h1>ViajeCompartido</h1>
        <p>Encuentra o publica viajes para compartir coche</p>
      </header>
      
      <div className="container">
        {selectedTrip ? (
          <div className="trip-details-modal">
            <div className="trip-details-content">
              <h2>Detalles del Viaje</h2>
              <div className="trip-route-large">
                <strong>{selectedTrip.from}</strong> → <strong>{selectedTrip.to}</strong>
              </div>
              
              <div className="trip-details-grid">
                <div className="trip-info-section">
                  <h3>Información del Viaje</h3>
                  <p><strong>Fecha:</strong> {selectedTrip.date}</p>
                  <p><strong>Precio:</strong> {selectedTrip.price}€</p>
                  <p><strong>Plazas disponibles:</strong> {selectedTrip.seats}</p>
                </div>
                
                <div className="driver-info-section">
                  <h3>Información del Conductor</h3>
                  <div className="driver-profile">
                    <img src={selectedTrip.driverPhoto} alt="Foto del conductor" className="profile-photo" />
                    <div>
                      <p><strong>Conductor:</strong> {selectedTrip.driver}</p>
                      <div className="rating">
                        {renderStars(selectedTrip.rating)}
                        <span className="rating-number">({selectedTrip.rating})</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="car-info-section">
                  <h3>Información del Vehículo</h3>
                  <img src={selectedTrip.carPhoto} alt="Foto del coche" className="car-photo" />
                  <p><strong>Modelo:</strong> {selectedTrip.car}</p>
                  <p><strong>Placa:</strong> {selectedTrip.licensePlate}</p>
                </div>
              </div>
              
              <div className="trip-actions">
                <button className="reserve-btn">Reservar</button>
                <button className="back-btn" onClick={closeDetails}>Volver</button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="search-section">
              <h2>Buscar Viajes</h2>
              <div className="search-form">
                <input 
                  type="text" 
                  name="from" 
                  placeholder="Origen" 
                  value={searchCriteria.from} 
                  onChange={handleSearchChange} 
                />
                <input 
                  type="text" 
                  name="to" 
                  placeholder="Destino" 
                  value={searchCriteria.to} 
                  onChange={handleSearchChange} 
                />
                <input 
                  type="date" 
                  name="date" 
                  value={searchCriteria.date} 
                  onChange={handleSearchChange} 
                />
              </div>
            </div>
            
            <div className="trips-list">
              <h2>Viajes Disponibles</h2>
              {filteredTrips.length === 0 ? (
                <p>No hay viajes disponibles con estos criterios</p>
              ) : (
                filteredTrips.map(trip => (
                  <div key={trip.id} className="trip-card">
                    <div className="trip-route">
                      <strong>{trip.from}</strong> → <strong>{trip.to}</strong>
                    </div>
                    <div className="trip-details">
                      <p>Fecha: {trip.date}</p>
                      <p>Precio: {trip.price}€</p>
                      <p>Plazas: {trip.seats}</p>
                      <p>Conductor: {trip.driver}</p>
                      <div className="rating-preview">
                        {renderStars(trip.rating)}
                      </div>
                    </div>
                    <button className="details-btn" onClick={() => viewTripDetails(trip)}>Ver Detalles</button>
                  </div>
                ))
              )}
            </div>
            
            <div className="add-trip-section">
              <h2>Publicar un Viaje</h2>
              <form onSubmit={addTrip}>
                <div className="form-group">
                  <h3>Información del Viaje</h3>
                  <input 
                    type="text" 
                    name="from" 
                    placeholder="Origen" 
                    value={newTrip.from} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="text" 
                    name="to" 
                    placeholder="Destino" 
                    value={newTrip.to} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="date" 
                    name="date" 
                    value={newTrip.date} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="number" 
                    name="price" 
                    placeholder="Precio (€)" 
                    value={newTrip.price} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="number" 
                    name="seats" 
                    placeholder="Plazas disponibles" 
                    value={newTrip.seats} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <h3>Información del Conductor y Vehículo</h3>
                  <input 
                    type="text" 
                    name="driver" 
                    placeholder="Tu nombre" 
                    value={newTrip.driver} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="text" 
                    name="licensePlate" 
                    placeholder="Placa del vehículo" 
                    value={newTrip.licensePlate} 
                    onChange={handleInputChange} 
                    required 
                  />
                  <input 
                    type="text" 
                    name="car" 
                    placeholder="Modelo del coche" 
                    value={newTrip.car} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                
                <button type="submit">Publicar Viaje</button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;

