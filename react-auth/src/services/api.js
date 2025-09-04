const API_URL = import.meta.env.VITE_API_BASE_URL

export const register = async (userData) =>{
    try{
        const response = await fetch(`${API_URL}/auth/register`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(userData),
        });

        if(!response.ok){
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to register');
        }
        return response.json();
    }catch(error){
        throw error;
    }
};

export const login = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to login');
    }
    return response.json(); // This will return { token: "..." }
  } catch (error) {
    throw error;
  }
};