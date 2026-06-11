import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

function MySessions() {
  const { user } = useAuth();
  const [bookedTrainers, setBookedTrainers] = useState([]);
  const [bookedMachines, setBookedMachines] = useState([]);
  const [bookedNutritionists, setBookedNutritionists] = useState([]);

  useEffect(() => { 
    // Load booked trainers, machines, and nutritionists from localStorage
    const bookedTrainersData = JSON.parse(localStorage.getItem('bookedTrainers') || '[]');
    const bookedMachinesData = JSON.parse(localStorage.getItem('bookedMachines') || '[]');
    const bookedNutritionistsData = JSON.parse(localStorage.getItem('bookedNutritionists') || '[]');
    setBookedTrainers(bookedTrainersData);
    setBookedMachines(bookedMachinesData);
    setBookedNutritionists(bookedNutritionistsData);
  }, []);

  return (
    <div className="min-vh-100 text-white py-5 px-3" style={{ background: '#0a0a0a' }}>
      <div className="mx-auto" style={{ maxWidth: '1000px' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-5 pb-4 border-bottom border-secondary border-opacity-15"
        >
          <h1 className="fw-black mb-2" style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            background: 'linear-gradient(135deg, #ff7a00, #ffc107)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            My Sessions & Bookings
          </h1>
          <p className="text-secondary small m-0">View all your booked sessions with trainers, machines, and nutritionists.</p>
        </motion.div>

        {/* Booked Trainers Section */}
        {bookedTrainers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-4 rounded border border-success border-opacity-25"
            style={{ backgroundColor: 'rgba(0, 230, 115, 0.05)' }}
          >
            <h4 className="text-success text-uppercase fw-black mb-4 d-flex align-items-center gap-2" style={{ letterSpacing: '1px', fontSize: '1.1rem' }}>
              ✅ My Booked Trainers
            </h4>
            <div className="row g-3">
              {bookedTrainers.map((trainer, idx) => (
                <div key={trainer.id || idx} className="col-lg-4 col-md-6">
                  <div className="p-3 rounded h-100 d-flex flex-column gap-2" style={{
                    background: 'rgba(0, 230, 115, 0.08)',
                    border: '1px solid rgba(0, 230, 115, 0.2)',
                  }}>
                    <div className="d-flex align-items-center gap-3">
                      <img 
                        src={trainer.image_url || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop'} 
                        alt={trainer.name}
                        style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(0, 230, 115, 0.4)' }}
                      />
                      <div className="flex-grow-1">
                        <h6 className="text-white fw-bold mb-1">{trainer.name}</h6>
                        <span className="badge small fw-bold" style={{ background: 'rgba(0, 230, 115, 0.2)', color: '#00e673', borderRadius: '20px' }}>Booked</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Booked Machines Section */}
        {bookedMachines.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-4 rounded border border-info border-opacity-25"
            style={{ backgroundColor: 'rgba(13, 110, 253, 0.05)' }}
          >
            <h4 className="text-info text-uppercase fw-black mb-4 d-flex align-items-center gap-2" style={{ letterSpacing: '1px', fontSize: '1.1rem' }}>
              ⚙️ Booked Machines
            </h4>
            <div className="row g-3">
              {bookedMachines.map((machine, idx) => (
                <div key={machine.equipment_id || idx} className="col-lg-4 col-md-6">
                  <div className="p-3 rounded h-100 d-flex flex-column gap-2" style={{
                    background: 'rgba(13, 110, 253, 0.08)',
                    border: '1px solid rgba(13, 110, 253, 0.2)',
                  }}>
                    <div className="d-flex align-items-center gap-3">
                      <img 
                        src={machine.image_url || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop'} 
                        alt={machine.name}
                        style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(13, 110, 253, 0.4)' }}
                      />
                      <div className="flex-grow-1">
                        <h6 className="text-white fw-bold mb-1">{machine.name}</h6>
                        <span className="badge small fw-bold" style={{ background: 'rgba(13, 110, 253, 0.2)', color: '#0d6efd', borderRadius: '20px' }}>Booked</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Booked Nutritionists Section */}
        {bookedNutritionists.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 p-4 rounded border border-warning border-opacity-25"
            style={{ backgroundColor: 'rgba(255, 193, 7, 0.05)' }}
          >
            <h4 className="text-warning text-uppercase fw-black mb-4 d-flex align-items-center gap-2" style={{ letterSpacing: '1px', fontSize: '1.1rem' }}>
              🥗 Booked Nutritionists
            </h4>
            <div className="row g-3">
              {bookedNutritionists.map((nutritionist, idx) => (
                <div key={nutritionist.id || idx} className="col-lg-4 col-md-6">
                  <div className="p-3 rounded h-100 d-flex flex-column gap-2" style={{
                    background: 'rgba(255, 193, 7, 0.08)',
                    border: '1px solid rgba(255, 193, 7, 0.2)',
                  }}>
                    <div className="d-flex align-items-center gap-3">
                      <img 
                        src={nutritionist.image_url || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop'} 
                        alt={nutritionist.name}
                        style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255, 193, 7, 0.4)' }}
                      />
                      <div className="flex-grow-1">
                        <h6 className="text-white fw-bold mb-1">{nutritionist.name}</h6>
                        <span className="badge small fw-bold" style={{ background: 'rgba(255, 193, 7, 0.2)', color: '#ffc107', borderRadius: '20px' }}>Booked</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {bookedTrainers.length === 0 && bookedMachines.length === 0 && bookedNutritionists.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-5"
          >
            <p className="text-secondary small">No bookings yet. Explore trainers, machines, and nutritionists to get started!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default MySessions;
