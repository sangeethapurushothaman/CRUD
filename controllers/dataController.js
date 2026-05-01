const Data = require('../models/data');

//create data
exports.createData = async (req, res)=>{
    try{
        const result = await Data.create(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json(err);
    }

};