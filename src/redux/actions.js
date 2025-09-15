import axios from 'axios';

export const FETCH_USERS_START = 'FETCH_USERS_START';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';
export const FETCH_USERS_ERROR = 'FETCH_USERS_ERROR';

export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: FETCH_USERS_START });
    try {
      const response = await axios.get('https://dummyjson.com/users');
      dispatch({ type: FETCH_USERS_SUCCESS, payload: response.data.users });
    } catch (error) {
      dispatch({ type: FETCH_USERS_ERROR, payload: error.message });
    }
  };
};
