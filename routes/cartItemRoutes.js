import express from 'express';

import {fetchCartItems, addToCart, updateCartItem, deleteCartItem} from '../controllers/cart.controller.js';

const router = express.Router();

router.get('/', fetchCartItems);
router.post('/', addToCart);
router.put('/:id', updateCartItem);
router.delete('/:id', deleteCartItem);

export default router;