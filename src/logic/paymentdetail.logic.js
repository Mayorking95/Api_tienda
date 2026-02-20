import {pool} from "../DbConnection/db.js";

export const LgetAllPaymentDetail = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.paymentdetail where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No paymentdetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetPaymentDetailById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.paymentdetail Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No paymentdetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetPaymentDetailByPaymentId = async (req, res) => {
    const { paymentid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.paymentdetail Where isactive=B'1' and paymentid=$1 ", [paymentid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No paymentdetail data found"});
        return;
    }
    res.json(rows);
};

export const LcreatePaymentDetail = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.paymentdetail (paymentid, productid, units, unitprice, totalprice, statusid, isactive) VALUES ($1, $2, $3, $4, $5, $6, B'1') RETURNING *",
        [data.paymentid, data.productid, data.units, data.unitprice, data.totalprice, data.statusid]
    );
    res.json(rows[0]);
};

export const LupdatePaymentDetail = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.paymentdetail SET paymentid=$1, productid=$2, units=$3, unitprice=$4, totalprice=$5, statusid=$6, modifieddate=NOW() WHERE isactive=B'1' and id=$7 RETURNING *",
        [data.paymentid, data.productid, data.units, data.unitprice, data.totalprice, data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeletePaymentDetail = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.paymentdetail SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No paymentdetail data found to delete"});
        return;
    }

    res.json(rows[0]);
};