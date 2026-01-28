const express = require('express');
const router = express.Router();
const rooms = require('../models/roomModel');

router.get('/', (req, res) => {
    res.status(200).json({
        status: 200,
        message: 'Hotel Room Management API',
        endpoints: {
            GET: '/rooms',
            POST: '/rooms',
            PUT: '/rooms/:id',
            DELETE: '/rooms/:id',
        },
    });
});

router.get('/rooms', (req, res) => {
    const { type, price, isBooked, features } = req.query;

    let filteredRooms = rooms
        // filter by type
        .filter(room =>
            !type || room.type.toLowerCase().includes(type.toLowerCase())
        )
        // filter by price
        .filter(room =>
            !price || room.price <= parseFloat(price)
        )
        // filter by booking status
        .filter(room =>
            isBooked === undefined || room.isBooked === (isBooked === 'true')
        )
        // filter by features
        .filter(room =>
            !features ||
            room.features.some(feature =>
                feature.toLowerCase().includes(features.toLowerCase())
            )
        );

    if (filteredRooms.length === 0) {
        return res.status(404).json({
            status: 404,
            message: 'No rooms found matching the criteria',
            data: [],
        });
    }

    res.status(200).json({
        status: 200,
        message: 'Rooms retrieved successfully',
        data: filteredRooms,
    });
});


router.get('/rooms/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const room = rooms.find(room => room.id === id);

    if (!room) {
        return res.status(404).json({
            status: 404,
            message: `Room with ID ${id} not found`,
            data: null,
        });
    }

    res.status(200).json({
        status: 200,
        message: 'Room retrieved successfully',
        data: room,
    });
});


router.post('/rooms', (req, res) => {
    const { type, price, isBooked, features } = req.body;

    if (!type || !price) {
        return res.status(400).json({
            status: 400,
            message: 'Bad Request: type and price are required',
            data: null,
        });
    }

    const newRoom = {
        id: rooms.length ? Math.max(...rooms.map(r => r.id)) + 1 : 1,
        type,
        price,
        isBooked: isBooked ?? false,
        features: features || [],
    };

    rooms.push(newRoom);

    res.status(201).json({
        status: 201,
        message: 'Room created successfully',
        data: newRoom,
    });
});


router.put('/rooms/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = rooms.findIndex(room => room.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: 404,
            message: `Room with ID ${id} not found`,
            data: null,
        });
    }

    rooms[index] = { ...rooms[index], ...req.body, id };

    res.status(200).json({
        status: 200,
        message: 'Room updated successfully',
        data: rooms[index],
    });
});


router.delete('/rooms/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = rooms.findIndex(room => room.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: 404,
            message: `Room with ID ${id} not found`,
            data: null,
        });
    }

    rooms.splice(index, 1);

    res.status(200).json({
        status: 200,
        message: 'Room deleted successfully',
        data: null,
    });
});

module.exports = router;
