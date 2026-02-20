import {pool} from "../DbConnection/db.js";

export const LgetAllProduct = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.product where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No product data found"});
        return;
    }
    res.json(rows);
};

export const LgetProductById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.product Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No product data found"});
        return;
    }
    res.json(rows);
};

export const LgetProductByClientId = async (req, res) => {
    const { clientid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.product Where isactive=B'1' and clientid=$1 ", [clientid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No product data found"});
        return;
    }
    res.json(rows);
};

export const LcreateProduct = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.product (trademark, reference, length, width, height, terminaltype, terminalside, polarity, cca1, cca2, cca3, reservedcapacity, unitprice, urlimages, isactive) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, B'1') RETURNING *",
        [data.trademark, data.reference, data.length, data.width, data.height, data.terminaltype, data.terminalside, data.polarity, data.cca1, data.cca2, data.cca3, data.reservedcapacity, data.unitprice, data.urlimages]
    );
    res.json(rows[0]);
};

export const LupdateProduct = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.product SET trademark=$1, reference=$2, length=$3, width=$4, height=$5, terminaltype=$6, terminalside=$7, polarity=$8, cca1=$9, cca2=$10, cca3=$11, reservedcapacity=$12, unitprice=$13, urlimages=$14, modifieddate=NOW() WHERE isactive=B'1' and id=$15 RETURNING *",
        [data.trademark, data.reference, data.length, data.width, data.height, data.terminaltype, data.terminalside, data.polarity, data.cca1, data.cca2, data.cca3, data.reservedcapacity, data.unitprice, data.urlimages, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteProduct = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.product SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No product data found to delete"});
        return;
    }

    res.json(rows[0]);
};