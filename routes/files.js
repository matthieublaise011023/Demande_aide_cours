const express = require('express');

const router = express.Router();

const service = require('../services/files');

const multer = require('..//middlewares/files-storage');

const private = require('../middlewares/private');

//router.get('/', private.checkJWT, service.getAllFiles);

router.get('/:id', private.checkJWT, service.getOneFile);

router.post('/', multer.single('upload_file'), service.createOneFile);

router.put('/:id', private.checkJWT, multer.single('upload_file'), service.modifyOneFile);

router.delete('/:id', private.checkJWT, service.deleteOneFile);

module.exports = router;