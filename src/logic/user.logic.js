import {pool} from "../DbConnection/db.js";

export const LgetAllUser = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.user where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No user data found"});
        return;
    }
    res.json(rows);
};

export const LgetUserById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.user Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No user data found"});
        return;
    }
    res.json(rows);
};

export const LgetUserByClientId = async (req, res) => {
    const { clientid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.user Where isactive=B'1' and clientid=$1 ", [clientid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No user data found"});
        return;
    }
    res.json(rows);
};

export const LcreateUser = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.user (clientid, email, password, attempts, isblocked, isactive) VALUES ($1, $2, $3, $4, $5, B'1') RETURNING *",
        [data.clientid, data.email, data.password, data.attempts, data.isblocked]
    );
    res.json(rows[0]);
};

export const LupdateUser = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.user SET clientid=$1, email=$2, password=$3, attempts=$4, isblocked=$5, modifieddate=NOW() WHERE isactive=B'1' and id=$6 RETURNING *",
        [data.clientid, data.email, data.password, data.attempts, data.isblocked, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteUser = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.user SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No user data found to delete"});
        return;
    }

    res.json(rows[0]);
};