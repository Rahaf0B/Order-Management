import { Router } from 'express';
import { validateDto } from '../middleware/validation.middleware';
import { CreateOrderDto } from '../modules/order/dto/create-order.dto';
import orderController from '../modules/order/order.module';
import { authMiddleware } from '../middleware/auth.middleware';
import { SearchFilterDto } from '../dtos/filters/search-filter.dto';


const router = Router();

router.get('/',  [validateDto(SearchFilterDto , "query"),authMiddleware], orderController.getAll);
router.get('/order-statistics',  authMiddleware, orderController.getStatistics);
router.post('/create', [validateDto(CreateOrderDto), authMiddleware,], orderController.createOrder);

export default router;