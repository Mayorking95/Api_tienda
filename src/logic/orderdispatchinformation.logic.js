import {pool} from "../DbConnection/db.js";

export const LgetAllOrderDispatchInformation = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.orderdispatchinformation where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No orderdispatchinformation data found"});
        return;
    }
    res.json(rows);
};

export const LgetOrderDispatchInformationById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.orderdispatchinformation Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No orderdispatchinformation data found"});
        return;
    }
    res.json(rows);
};

export const LgetOrderDispatchInformationByOrderId = async (req, res) => {
    const { orderid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.orderdispatchinformation Where isactive=B'1' and orderid=$1 ", [orderid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No orderdispatchinformation data found"});
        return;
    }
    res.json(rows);
};

export const LcreateOrderDispatchInformation = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.orderdispatchinformation (orderid, addressid, phonenumberid, statusid, isactive) VALUES ($1, $2, $3, $4, B'1') RETURNING *",
        [data.orderid, data.addressid, data.phonenumberid, data.statusid]
    );
    res.json(rows[0]);
};

export const LupdateOrderDispatchInformation = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.orderdispatchinformation SET orderid=$1, addressid=$2, phonenumberid=$3, statusid=$4, modifieddate=NOW() WHERE isactive=B'1' and id=$5 RETURNING *",
        [data.orderid, data.addressid, data.phonenumberid, data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteOrderDispatchInformation = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.orderdispatchinformation SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No orderdispatchinformation data found to delete"});
        return;
    }

    res.json(rows[0]);
};