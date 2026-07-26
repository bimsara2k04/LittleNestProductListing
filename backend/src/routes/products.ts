import { Router, Request, Response, NextFunction } from 'express';
import { dummyJsonService } from '../services/dummyjson';

const router = Router();

/** GET /api/products?limit=20&skip=0 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = parseInt(req.query.skip as string) || 0;
    const data = await dummyJsonService.getProducts(limit, skip);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/** GET /api/products/search?q=phone&limit=20&skip=0 */
router.get('/search', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const q = (req.query.q as string) || '';
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = parseInt(req.query.skip as string) || 0;
    const data = await dummyJsonService.searchProducts(q, limit, skip);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/** GET /api/products/category/:slug */
router.get('/category/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = parseInt(req.query.skip as string) || 0;
    const data = await dummyJsonService.getProductsByCategory(slug, limit, skip);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

/** GET /api/products/:id */
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ message: 'Invalid product ID' });
      return;
    }
    const data = await dummyJsonService.getProductById(id);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
