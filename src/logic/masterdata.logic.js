import {pool} from "../DbConnection/db.js";

export const LgetAllMasterData = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.masterdata where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No masterdata data found"});
        return;
    }
    res.json(rows);
};

export const LgetMasterDataById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.masterdata Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No masterdata data found"});
        return;
    }
    res.json(rows);
};

export const LcreateMasterData = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.masterdata (description, isactive) VALUES ($1, B'1') RETURNING *",
        [data.description]
    );
    res.json(rows[0]);
};

export const LupdateMasterData = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.masterdata SET description=$1, modifieddate=NOW() WHERE isactive=B'1' and id=$2 RETURNING *",
        [data.description, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteMasterData = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.masterdata SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No masterdata data found to delete"});
        return;
    }

    res.json(rows[0]);
};