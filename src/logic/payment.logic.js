import {pool} from "../DbConnection/db.js";

export const LgetAllPayment = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.payment where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No payment data found"});
        return;
    }
    res.json(rows);
};

export const LgetPaymentById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.payment Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No payment data found"});
        return;
    }
    res.json(rows);
};

export const LgetPaymentByOrderId = async (req, res) => {
    const { orderid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.payment Where isactive=B'1' and orderid=$1 ", [orderid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No payment data found"});
        return;
    }
    res.json(rows);
};

export const LcreatePayment = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.payment (orderid, totalamount, statusid, isactive) VALUES ($1, $2, $3, B'1') RETURNING *",
        [data.orderid, data.totalamount, data.statusid]
    );
    res.json(rows[0]);
};

export const LupdatePayment = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.payment SET orderid=$1, totalamount=$2, statusid=$3, modifieddate=NOW() WHERE isactive=B'1' and id=$4 RETURNING *",
        [data.orderid, data.totalamount, data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeletePayment = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.payment SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No payment data found to delete"});
        return;
    }

    res.json(rows[0]);
};