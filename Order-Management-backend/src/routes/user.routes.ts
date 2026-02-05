import { Router } from 'express';
import { RegisterDto } from '../modules/user/dto/register.dto';
import { validateDto } from '../middleware/validation.middleware';
import userController from '../modules/user/user.module';
import { LoginDto } from '../modules/user/dto/login.dto';
import { authMiddleware } from '../middleware/auth.middleware';


const router = Router();

router.get('/profile',   authMiddleware, userController.getProfile);
router.post('/register', validateDto(RegisterDto), userController.register);
router.post('/login', validateDto(LoginDto), userController.login);
router.post('/logout', userController.logout);


export default router;