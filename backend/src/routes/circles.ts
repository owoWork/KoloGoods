import { Router, Request, Response } from 'express';

const router = Router();

/**
 * GET /api/circles
 * Retrieve all circles
 */
router.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Get all circles' });
});

/**
 * POST /api/circles
 * Create a new circle
 */
router.post('/', (req: Request, res: Response) => {
  res.json({ message: 'Create new circle' });
});

/**
 * GET /api/circles/:id
 * Get circle details
 */
router.get('/:id', (req: Request, res: Response) => {
  res.json({ message: `Get circle ${req.params.id}` });
});

/**
 * PUT /api/circles/:id
 * Update circle
 */
router.put('/:id', (req: Request, res: Response) => {
  res.json({ message: `Update circle ${req.params.id}` });
});

export default router;
