import Request from '../utils/request';

interface loginData {
  account: string;
  password: string;
}

export const login = (params: loginData) => {
  return Request.post('/v1/auth/login', params);
};
