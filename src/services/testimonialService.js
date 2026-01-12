const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * GET: Fetch all testimonials
 * URL: http://localhost:5000/api/testimonials
 */
export const getTestimonials = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/testimonials`);
        if (!response.ok) {
            throw new Error('Failed to fetch testimonials');
        }
        const data = await response.json();
        // Supabase uses 'id', not '_id'
        return data.map(item => ({ ...item, id: item.id })); 
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        throw error;
    }
};

/**
 * GET: Fetch a single testimonial
 */
export const getTestimonial = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/testimonials/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch testimonial');
        }
        const data = await response.json();
        return { ...data, id: data.id };
    } catch (error) {
        console.error('Error fetching testimonial:', error);
        throw error;
    }
};

/**
 * POST: Create a new testimonial
 * URL: http://localhost:5000/api/testimonials/create
 */
export const createTestimonial = async (testimonialData) => {
    try {
        // FIXED: Added '/create' to match the backend route
        const response = await fetch(`${API_BASE_URL}/testimonials/create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testimonialData),
        });
        
        if (!response.ok) {
            throw new Error('Failed to create testimonial');
        }
        const data = await response.json();
        return { ...data, id: data.id };
    } catch (error) {
        console.error('Error creating testimonial:', error);
        throw error;
    }
};

/**
 * PUT: Update an existing testimonial
 */
export const updateTestimonial = async (id, testimonialData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/testimonials/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testimonialData),
        });
        if (!response.ok) {
            throw new Error('Failed to update testimonial');
        }
        const data = await response.json();
        return { ...data, id: data.id };
    } catch (error) {
        console.error('Error updating testimonial:', error);
        throw error;
    }
};

/**
 * DELETE: Remove a testimonial
 */
export const deleteTestimonial = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/testimonials/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Failed to delete testimonial');
        }
        return true;
    } catch (error) {
        console.error('Error deleting testimonial:', error);
        throw error;
    }
};