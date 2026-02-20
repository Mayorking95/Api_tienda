import {pool} from "../DbConnection/db.js";

export const LgetAllShoppingChart = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.shoppingchart where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No shoppingchart data found"});
        return;
    }
    res.json(rows);
};

export const LgetShoppingChartById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.shoppingchart Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No shoppingchart data found"});
        return;
    }
    res.json(rows);
};

export const LgetShoppingChartByStatusId = async (req, res) => {
    const { statusid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.shoppingchart Where isactive=B'1' and statusid=$1 ", [statusid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No shoppingchart data found"});
        return;
    }
    res.json(rows);
};

export const LcreateShoppingChart = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.shoppingchart (statusid, isactive) VALUES ($1, B'1') RETURNING *",
        [data.statusid]
    );
    res.json(rows[0]);
};

export const LupdateShoppingChart = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.shoppingchart SET statusid=$1, modifieddate=NOW() WHERE isactive=B'1' and id=$2 RETURNING *",
        [data.statusid, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteShoppingChart = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.shoppingchart SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No shoppingchart data found to delete"});
        return;
    }

    res.json(rows[0]);
};