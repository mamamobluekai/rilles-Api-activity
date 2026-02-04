
const Room = require('../models/roomModel');

const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.status(200).json(rooms);
        } catch (error) {
        res.status(500).json({ message: error.message });
        }
    }


const createRoom = async (req, res) => {
    try {
        const newRoom = await Room.create(req.body);
        res.status(201).json(newRoom);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.parans.id);
        if(!room) return res.status(404).json({ message: 'Room not found' });
        res.status(200). json(room);
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}


const updateRoom = async (req, res) => {
try {
    const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    })
    if (!room) return res.status(404).json({ message: 'Room not found' });
        res.status(200).json(room);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}



const deleteRoom = async (req, res) => {
    try {
        const room = await Room.findByldAndDelete( req. parans. id);
        if (troom) return res.status(404).json({ message: 'Room not found' });
        res.status(200).json({ message: 'Room deleted successfully' });
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
}


module.exports = {
getAllRooms,
createRoom,
getRoomById,
updateRoom,
deleteRoom,
};