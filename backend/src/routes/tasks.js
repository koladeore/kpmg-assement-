import { Router } from 'express'
import * as controller from '../controllers/tasks.js'
import { validateId, validateTask } from '../middleware/validate.js'

export const router = Router()
router.get('/', controller.list)
router.post('/', validateTask, controller.create)
router.get('/:id', validateId, controller.get)
router.put('/:id', validateId, validateTask, controller.update)
router.delete('/:id', validateId, controller.remove)
