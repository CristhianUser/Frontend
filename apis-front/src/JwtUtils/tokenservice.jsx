const getToken = () => sessionStorage.getItem('accessToken');
const getRefreshToken = () => sessionStorage.getItem('refreshToken');

const setTokens = (accessToken, refreshToken) => {
  sessionStorage.setItem('accessToken', accessToken);
  sessionStorage.setItem('refreshToken', refreshToken);
};

const clearTokens = () => {
  sessionStorage.removeItem('accessToken');
  sessionStorage.removeItem('refreshToken');
};

const getRoles = () => {
  const roleString = sessionStorage.getItem('roles');
  if(!roleString) return [];
  return roleString.split(',').map(roles => roles.trim());
}

const setRoles = (roles) => {
    sessionStorage.setItem('roles', roles.join(',')); 
};

export default {
  getToken,
  getRefreshToken,
  setTokens,
  clearTokens,
  getRoles,
  setRoles
};