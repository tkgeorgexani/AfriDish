import { getApiUrls } from "@/config/api";

const API_URLS = getApiUrls();

/**
 * Create a new reservation
 * @param {Object} reservationData - Reservation details
 * @param {string} accessToken - User access token
 * @returns {Promise<Object>} Created reservation
 */
export const createReservation = async (reservationData, accessToken) => {
  const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify(reservationData)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Error creating reservation');
  }

  return await response.json();
};

/**
 * Get reservations for a specific restaurant
 * @param {string} restaurantId - Restaurant ID
 * @param {string} accessToken - User access token
 * @param {Object} filters - Optional filters (date, status, etc.)
 * @returns {Promise<Array>} List of reservations
 */
export const getRestaurantReservations = async (restaurantId, accessToken, filters = {}) => {
  const queryParams = new URLSearchParams(filters).toString();
  const url = `${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/restaurant/${restaurantId}${queryParams ? `?${queryParams}` : ''}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Error fetching reservations');
  }

  return await response.json();
};

/**
 * Get customer's reservations
 * @param {string} accessToken - User access token
 * @returns {Promise<Array>} List of customer reservations
 */
export const getCustomerReservations = async (accessToken) => {
  const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/customer`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Error fetching customer reservations');
  }

  return await response.json();
};

/**
 * Update reservation status
 * @param {string} reservationId - Reservation ID
 * @param {string} status - New status (confirmed, cancelled, completed, no-show)
 * @param {string} accessToken - User access token
 * @returns {Promise<Object>} Updated reservation
 */
export const updateReservationStatus = async (reservationId, status, accessToken) => {
  const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/${reservationId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify({ status })
  });

  if (!response.ok) {
    throw new Error('Error updating reservation status');
  }

  return await response.json();
};

/**
 * Cancel a reservation
 * @param {string} reservationId - Reservation ID
 * @param {string} accessToken - User access token
 * @returns {Promise<Object>} Cancelled reservation
 */
export const cancelReservation = async (reservationId, accessToken) => {
  return updateReservationStatus(reservationId, 'cancelled', accessToken);
};

/**
 * Check table availability
 * @param {string} restaurantId - Restaurant ID
 * @param {string} date - Reservation date
 * @param {string} time - Reservation time
 * @param {number} guests - Number of guests
 * @returns {Promise<Object>} Availability status
 */
export const checkAvailability = async (restaurantId, date, time, guests) => {
  const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/availability`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ restaurantId, date, time, guests })
  });

  if (!response.ok) {
    throw new Error('Error checking availability');
  }

  return await response.json();
};

/**
 * Get available time slots for a specific date
 * @param {string} restaurantId - Restaurant ID
 * @param {string} date - Date to check
 * @param {number} guests - Number of guests
 * @returns {Promise<Array>} Available time slots
 */
export const getAvailableTimeSlots = async (restaurantId, date, guests) => {
  const response = await fetch(
    `${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/available-slots?restaurantId=${restaurantId}&date=${date}&guests=${guests}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );

  if (!response.ok) {
    throw new Error('Error fetching available time slots');
  }

  return await response.json();
};

/**
 * Get reservation by ID
 * @param {string} reservationId - Reservation ID
 * @param {string} accessToken - User access token
 * @returns {Promise<Object>} Reservation details
 */
export const getReservationById = async (reservationId, accessToken) => {
  const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/${reservationId}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Error fetching reservation');
  }

  return await response.json();
};

/**
 * Update reservation details
 * @param {string} reservationId - Reservation ID
 * @param {Object} updateData - Data to update
 * @param {string} accessToken - User access token
 * @returns {Promise<Object>} Updated reservation
 */
export const updateReservation = async (reservationId, updateData, accessToken) => {
  const response = await fetch(`${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/${reservationId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    body: JSON.stringify(updateData)
  });

  if (!response.ok) {
    throw new Error('Error updating reservation');
  }

  return await response.json();
};

/**
 * Get reservation statistics for a restaurant
 * @param {string} restaurantId - Restaurant ID
 * @param {string} accessToken - User access token
 * @param {Object} dateRange - Start and end dates
 * @returns {Promise<Object>} Reservation statistics
 */
export const getReservationStats = async (restaurantId, accessToken, dateRange = {}) => {
  const queryParams = new URLSearchParams(dateRange).toString();
  const url = `${API_URLS.SERVICIOS_GENERALES_URL}/api/v1/reservations/restaurant/${restaurantId}/stats${queryParams ? `?${queryParams}` : ''}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Error fetching reservation statistics');
  }

  return await response.json();
};
