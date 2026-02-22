import { UserDTO } from '../models/User';

declare global {
  namespace Express {
    interface Request {
      user?: UserDTO;
    }
  }
}

export {};
