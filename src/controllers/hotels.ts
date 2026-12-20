import Hotel from '../models/hotel'

async const hotels = (req, res) => {
    try{
        const newHotel = new Hotel(req.body);

        const savedHotel = await newHotel.save();
        res.status(200).json(savedHotel)
    }catch(err){
        res.status(500).json({
            err
        })
    }
}

export default hotels