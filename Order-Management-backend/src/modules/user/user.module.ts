import { UserRepository } from "./user.repository";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";
import { UserValidator } from "./validators/user.validator";

const userRepository = new UserRepository();
const userValidator = new UserValidator(userRepository);
const userService = new UserService(userRepository,userValidator);
const userController = new UserController(userService);

export default userController;
