import { Router, Request, Response, NextFunction } from 'express';
import { dummyJsonService } from '../services/dummyjson';

const router = Router();

/** GET /api/categories */
router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await dummyJsonService.getCategories();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
