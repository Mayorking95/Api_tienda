import fs from 'fs';
import {pool} from "../DbConnection/db.js";

export const LgetAllImages = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.images where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No images data found"});
        return;
    }
    res.json(rows);
};

export const LgetImageById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.images Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No images data found"});
        return;
    }
    res.json(rows);
};

export const LgetImageByProductId = async (req, res) => {
    const { productid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.images Where isactive=B'1' and productid=$1 ", [productid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No images data found"});
        return;
    }
    res.json(rows);
};

export const LcreateImage = async (req, res) => {
    const data = req.body;
    const imageData = fs.readFileSync(data.image);
    const { rows} = await pool.query(
        "INSERT INTO dbo.images (productid, image, isactive) VALUES ($1, $2, B'1') RETURNING *",
        [data.productid, imageData]
    );
    res.json(rows[0]);
};

export const LupdateImage = async (req, res) => {
    const data = req.body;
    const imageData = fs.readFileSync(data.image);
    const { rows} = await pool.query(
        "UPDATE dbo.images SET image=$1, modifieddate=NOW() WHERE isactive=B'1' and id=$2 RETURNING *",
        [imageData, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteImage = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.images SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No images data found to delete"});
        return;
    }

    res.json(rows[0]);
};