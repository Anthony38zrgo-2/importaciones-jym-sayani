/**
 * Cobertura inicial para el selector de delivery.
 * "Otra provincia" evita afirmar una cobertura no confirmada y permite
 * coordinar el destino exacto por WhatsApp.
 */
export const DELIVERY_LOCATIONS = [
  {
    province: "Lima",
    districts: [
      "Ate", "Barranco", "Breña", "Carabayllo", "Chorrillos", "Comas",
      "El Agustino", "Independencia", "Jesús María", "La Molina", "La Victoria",
      "Lima", "Lince", "Los Olivos", "Lurigancho-Chosica", "Magdalena del Mar",
      "Miraflores", "Pueblo Libre", "Puente Piedra", "Rímac", "San Borja",
      "San Isidro", "San Juan de Lurigancho", "San Juan de Miraflores",
      "San Luis", "San Martín de Porres", "San Miguel", "Santa Anita",
      "Santiago de Surco", "Surquillo", "Villa El Salvador", "Villa María del Triunfo"
    ]
  },
  {
    province: "Callao",
    districts: ["Bellavista", "Callao", "Carmen de la Legua-Reynoso", "La Perla", "La Punta", "Mi Perú", "Ventanilla"]
  },
  {
    province: "Otra provincia",
    districts: ["Distrito por coordinar"]
  }
];
