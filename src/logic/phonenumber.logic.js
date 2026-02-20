import {pool} from "../DbConnection/db.js";

export const LgetAllPhoneNumber = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.phonenumber where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No phonenumber data found"});
        return;
    }
    res.json(rows);
};

export const LgetPhoneNumberById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.phonenumber Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No phonenumber data found"});
        return;
    }
    res.json(rows);
};

export const LgetPhoneNumberByClientId = async (req, res) => {
    const { clientid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.phonenumber Where isactive=B'1' and clientid=$1 ", [clientid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No phonenumber data found"});
        return;
    }
    res.json(rows);
};

export const LcreatePhoneNumber = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.phonenumber (clientid, phonenumber, phonenumbertypeid, isactive) VALUES ($1, $2, $3, B'1') RETURNING *",
        [data.clientid, data.phonenumber, data.phonenumbertypeid]
    );
    res.json(rows[0]);
};

export const LupdatePhoneNumber = async (req, res) => {
    const data = req.body;
    console.log(data);
    const { rows} = await pool.query(
        "UPDATE dbo.phonenumber SET clientid=$1, phonenumber=$2, phonenumbertypeid=$3, modifieddate=NOW() WHERE isactive=B'1' and id=$4 RETURNING *",
        [data.clientid, data.phonenumber, data.phonenumbertypeid, data.id]
    );
    res.json(rows[0]);
};

export const LdeletePhoneNumber = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.phonenumber SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No phonenumber data found to delete"});
        return;
    }

    res.json(rows[0]);
};