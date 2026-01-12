const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const getJobs = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/Careers`);
        if (!response.ok) throw new Error('Failed to fetch jobs');
        const data = await response.json();
        // Supabase uses 'id', not '_id'
        return data.map(item => ({ ...item, id: item.id }));
    } catch (error) {
        console.error('Error fetching jobs:', error);
        throw error;
    }
};

export const createJob = async (jobData) => {
    try {
        // FIXED URL: Added /create to match backend route
        const response = await fetch(`${API_BASE_URL}/Careers/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(jobData),
        });
        if (!response.ok) throw new Error('Failed to create job');
        const data = await response.json();
        return { ...data, id: data.id };
    } catch (error) {
        console.error('Error creating job:', error);
        throw error;
    }
};