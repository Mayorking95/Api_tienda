import {pool} from "../DbConnection/db.js";

export const LgetAllKardex = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.kardex where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No kardex data found"});
        return;
    }
    res.json(rows);
};

export const LgetKardexById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.kardex Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No kardex data found"});
        return;
    }
    res.json(rows);
};

export const LgetKardexByProductId = async (req, res) => {
    const { productid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.kardex Where isactive=B'1' and productid=$1 ", [productid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No kardex data found"});
        return;
    }
    res.json(rows);
};

export const LcreateKardex = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.kardex (productid, stock, isactive) VALUES ($1, $2, B'1') RETURNING *",
        [data.productid, data.stock]
    );
    res.json(rows[0]);
};

export const LupdateKardex = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.kardex SET stock=$1, modifieddate=NOW() WHERE isactive=B'1' and id=$2 RETURNING *",
        [data.stock, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteKardex = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.kardex SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No kardex data found to delete"});
        return;
    }

    res.json(rows[0]);
};