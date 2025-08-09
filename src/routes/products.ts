import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateJWT, authorizeRoles } from '../middleware/auth';
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct } from '../controllers/productController';
import { logError, logAction } from '../middleware/logging';

const router = express.Router();

// Middleware for request validation
const validateProduct = [
  check('name').isString().withMessage('Product name must be a string').notEmpty().withMessage('Product name is required'),
  check('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
];

// Error handling middleware
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get all products
router.get('/', authenticateJWT, authorizeRoles('admin', 'manager'), async (req: Request, res: Response) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to get a product by id
router.get('/:id', authenticateJWT, authorizeRoles('admin', 'manager'), async (req: Request, res: Response) => {
  try {
    const product = await getProductById(parseInt(req.params.id, 10));
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to create a new product
router.post('/', authenticateJWT, authorizeRoles('admin'), validateProduct, handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { name, price, description } = req.body;
    const newProduct = await createProduct({ name, price, description });
    logAction(`Product created: ${newProduct.name}`);
    res.status(201).json(newProduct);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to update a product
router.put('/:id', authenticateJWT, authorizeRoles('admin'), validateProduct, handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const { name, price, description } = req.body;
    const updatedProduct = await updateProduct(productId, { name, price, description });
    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    logAction(`Product updated: ${updatedProduct.name}`);
    res.json(updatedProduct);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to delete a product
router.delete('/:id', authenticateJWT, authorizeRoles('admin'), async (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const deleted = await deleteProduct(productId);
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }
    logAction(`Product deleted with ID: ${productId}`);
    res.status(204).send();
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
