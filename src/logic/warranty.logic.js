import {pool} from "../DbConnection/db.js";

export const LgetAllWarranty = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.warranty where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No warranty data found"});
        return;
    }
    res.json(rows);
};

export const LgetWarrantyById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.warranty Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No warranty data found"});
        return;
    }
    res.json(rows);
};

export const LgetWarrantyByProductId = async (req, res) => {
    const { productid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.warranty Where isactive=B'1' and productid=$1 ", [productid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No warranty data found"});
        return;
    }
    res.json(rows);
};

export const LcreateWarranty = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.warranty (productid, private, public, taxi, motorcycle, isactive) VALUES ($1, $2, $3, $4, $5, B'1') RETURNING *",
        [data.productid, data.private, data.public, data.taxi, data.motorcycle]
    );
    res.json(rows[0]);
};

export const LupdateWarranty = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.warranty SET productid=$1, private=$2, public=$3, taxi=$4, motorcycle=$5, modifieddate=NOW() WHERE isactive=B'1' and id=$6 RETURNING *",
        [data.productid, data.private, data.public, data.taxi, data.motorcycle, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteWarranty = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.warranty SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No warranty data found to delete"});
        return;
    }

    res.json(rows[0]);
};