import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { RegisterDto } from './dto/register.dto';
import { ONE_HOUR } from '../../constants/time.constants';
import { LoginDto } from './dto/login.dto';
import { AuthRequest } from '../../interfaces/jwt.interface';


export class UserController {
    private userService: UserService;

    constructor(userService: UserService) {
        this.userService = userService;
    }


    /**
     * Retrieves the profile information for the authenticated user.
     * Requires authentication middleware to be applied to the route.
     */
    getProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            const user = await this.userService.getProfile(req.user!);
            res.send({ success: true, data: user });
        } catch (error) {
            next(error);
        }
    };

    /**
     * Registers a new user account.
     * Creates the user, generates a JWT token, and sets it as an HTTP-only cookie.
     * Cookie is configured with secure flags (httpOnly, secure, sameSite) and expires after ONE_HOUR.
     */
    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { user, token } = await this.userService.register(req.body as RegisterDto);

            res.cookie("token", token, {
                httpOnly: true,
                secure: true,
                sameSite: "strict",
                maxAge: ONE_HOUR,
            });
            res.status(201).send({ success: true, data: user });
        } catch (error) {
            next(error);
        }
    };

    /**
     * Authenticates an existing user and logs them in.
     * Validates credentials, generates a JWT token, and sets it as an HTTP-only cookie.
     * Cookie is configured with secure flags (httpOnly, secure, sameSite) and expires after ONE_HOUR.
     */
    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { user, token } = await this.userService.login(req.body as LoginDto);
            res.cookie("token", token, {
                httpOnly: true,
                secure: true,
                sameSite: "strict",
                maxAge: ONE_HOUR,
            });
            res.status(200).send({ success: true, data: user });
        } catch (error) {
            next(error);
        }
    };

    /**
     * Logs out the current user by clearing the authentication cookie.
     * Removes the token cookie with the same secure flags used when setting it.
     */
    logout = async (req: Request, res: Response, next: NextFunction) => {
        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
        });

        res.status(200).json({ success: true });
    };

}