import {pool} from "../DbConnection/db.js";

export const LgetAllShoppingChartDetail = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.shoppingchartdetail where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No shoppingchartdetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetShoppingChartDetailById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.shoppingchartdetail Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No shoppingchartdetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetShoppingChartDetailByShoppingChartId = async (req, res) => {
    const { shoppingchartid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.shoppingchartdetail Where isactive=B'1' and shoppingchartid=$1 ", [shoppingchartid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No shoppingchartdetail data found"});
        return;
    }
    res.json(rows);
};

export const LcreateShoppingChartDetail = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.shoppingchartdetail (shoppingchartid, productid, units, unitprice, totalprice, statusid, isactive) VALUES ($1, $2, $3, $4, $5, $6, B'1') RETURNING *",
        [data.shoppingchartid, data.productid, data.units, data.unitprice, data.totalprice, data.statusid]
    );
    res.json(rows[0]);
};

export const LupdateShoppingChartDetail = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.shoppingchartdetail SET shoppingchartid=$1, productid=$2, units=$3, unitprice=$4, totalprice=$5, statusid=$6, modifieddate=NOW() WHERE isactive=B'1' and id=$7 RETURNING *",
        [data.shoppingchartid, data.productid, data.units, data.unitprice, data.totalprice, data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteShoppingChartDetail = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.shoppingchartdetail SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No shoppingchartdetail data found to delete"});
        return;
    }

    res.json(rows[0]);
};