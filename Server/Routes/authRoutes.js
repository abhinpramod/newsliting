const express = require('express')
const {signin,login,cheak} = require('../Controller/Authcontroller')
const protectRouteuser = require('../middleware/authmiddleware')

const router = express.Router()

router.post('/signin',signin)
router.post('/login',login)
router.get('/checkAuth',protectRouteuser,cheak)


module.exports = router