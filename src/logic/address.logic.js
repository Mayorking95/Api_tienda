import {pool} from "../DbConnection/db.js";

export const LgetAllAddress = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.address where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No address data found"});
        return;
    }
    res.json(rows);
};

export const LgetAddressById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.address Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No address data found"});
        return;
    }
    res.json(rows);
};

export const LgetAddressByClientId = async (req, res) => {
    const { clientId } = req.params;    
    const { rows} = await pool.query(
        "SELECT * FROM dbo.address Where isactive=B'1' and  clientid=$1", [clientId]);

    if (rows.length === 0) {
        res.status(404).json({message: "No address data found"});
        return;
    }
    
    res.json(rows);
};

export const LcreateAddress = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.address (clientid, countryid, departmentid, cityid, address, aditionalinfo,addresstypeid, isactive) VALUES ($1, $2, $3, $4, $5, $6, $7, B'1') RETURNING *",
        [data.clientid, data.countryid, data.departmentid, data.cityid, data.address, data.aditionalinfo, data.addresstypeid]
    );
    res.json(rows[0]);
};

export const LupdateAddress = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.address SET countryid=$1, departmentid=$2, cityid=$3, address=$4, aditionalinfo=$5, addresstypeid=$6, modifieddate=NOW() WHERE isactive=B'1' and id=$7 RETURNING *",
        [data.countryid, data.departmentid, data.cityid, data.address, data.aditionalinfo, data.addresstypeid, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteAddress = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.address SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No address data found to delete"});
        return;
    }

    res.json(rows[0]);
};