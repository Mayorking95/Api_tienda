import {pool} from "../DbConnection/db.js";

export const LgetAllOrder = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.order where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No order data found"});
        return;
    }
    res.json(rows);
};

export const LgetOrderById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.order Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No order data found"});
        return;
    }
    res.json(rows);
};

export const LgetOrderByClientId = async (req, res) => {
    const { clientid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.order Where isactive=B'1' and clientid=$1 ", [clientid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No order data found"});
        return;
    }
    res.json(rows);
};

export const LcreateOrder = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.order (clientid, totalamount, statusid, isactive) VALUES ($1, $2, $3, B'1') RETURNING *",
        [data.clientid, data.totalamount, data.statusid]
    );
    res.json(rows[0]);
};

export const LupdateOrder = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.order SET clientid=$1, totalamount=$2, statusid=$3, modifieddate=NOW() WHERE isactive=B'1' and id=$4 RETURNING *",
        [data.clientid, data.totalamount, data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteOrder = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.order SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No order data found to delete"});
        return;
    }

    res.json(rows[0]);
};