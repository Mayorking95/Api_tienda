import {pool} from "../DbConnection/db.js";

export const LgetAllOrderDetail = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.orderdetail where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No orderdetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetOrderDetailById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.orderdetail Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No orderdetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetOrderDetailByOrderId = async (req, res) => {
    const { orderid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.orderdetail Where isactive=B'1' and orderid=$1 ", [orderid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No orderdetail data found"});
        return;
    }
    res.json(rows);
};

export const LcreateOrderDetail = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.orderdetail (orderid, productid, units, unitprice, totalprice, statusid, isactive) VALUES ($1, $2, $3, $4, $5, $6, B'1') RETURNING *",
        [data.orderid, data.productid, data.units, data.unitprice, data.totalprice, data.statusid]
    );
    res.json(rows[0]);
};

export const LupdateOrderDetail = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.orderdetail SET orderid=$1, productid=$2, units=$3, unitprice=$4, totalprice=$5, statusid=$6, modifieddate=NOW() WHERE isactive=B'1' and id=$7 RETURNING *",
        [data.orderid, data.productid, data.units, data.unitprice, data.totalprice, data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteOrderDetail = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.orderdetail SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No orderdetail data found to delete"});
        return;
    }

    res.json(rows[0]);
};