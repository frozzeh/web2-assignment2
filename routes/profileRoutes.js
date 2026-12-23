const router = require('express').Router();
const controller = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');

router.get('/', controller.getProfiles);
router.get('/:id', controller.getProfile);
router.post('/', validateProfile, controller.createProfile);
router.put('/:id', validateProfile, controller.updateProfile);
router.delete('/:id', controller.deleteProfile);

module.exports = router;
