// const mongoose = require("mongoose");
import mongoose from "mongoose";
const Schema = mongoose.Schema;

// const Image = require("./schemas/Image");
import Image from "./schemas/Image.js";

const booru_schema = new Schema({
    owner: {
        type: String,
        required: true
    },
    imgs: {
        type: Array,
        of: Image,
        default: []
    },
    tags: {
        type: Map,
        of: [Image],
        default: {}
    },
    header: {
        type: String,
        required: true
    },
}, { collection: "_boorus" });

// module.exports = mongoose.model("Booru", booru_schema);
export default mongoose.model("Booru", booru_schema);