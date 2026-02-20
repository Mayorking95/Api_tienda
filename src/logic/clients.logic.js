import {pool} from "../DbConnection/db.js";

export const LgetAllClients = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.client where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No client data found"});
        return;
    }
    res.json(rows);
};

export const LgetClientById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.client Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No client data found"});
        return;
    }
    res.json(rows);
};

export const LcreateClient = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.client (firstname, secondname, firstsurname, secondsurname, birthday, genderid, identificationtypeid, identificationnumber, isactive) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, B'1') RETURNING *",
        [data.firstname, data.secondname, data.firstsurname, data.secondsurname, data.birthday, data.genderid, data.identificationtypeid, data.identificationnumber]
    );
    res.json(rows[0]);
};

export const LupdateClient = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.client SET firstname=$1, secondname=$2, firstsurname=$3, secondsurname=$4, birthday=$5, genderid=$6, identificationtypeid=$7, identificationnumber=$8, modifieddate=NOW() WHERE isactive=B'1' and id=$9 RETURNING *",
        [data.firstname, data.secondname, data.firstsurname, data.secondsurname, data.birthday, data.genderid, data.identificationtypeid, data.identificationnumber, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteClient = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.client SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No client data found to delete"});
        return;
    }

    res.json(rows[0]);
};