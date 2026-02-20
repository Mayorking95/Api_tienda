import {pool} from "../DbConnection/db.js";

export const LgetAllMasterDataDetail = async (req, res) => {
    const { rows} = await pool.query(
        "SELECT * FROM dbo.masterdatadetail where isactive=B'1'");
    if (rows.length === 0) {
        res.status(404).json({message: "No masterdatadetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetMasterDataDetailById = async (req, res) => {
    const { id } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.masterdatadetail Where isactive=B'1' and id=$1 ", [id]);
    if (rows.length === 0) {
        res.status(404).json({message: "No masterdatadetail data found"});
        return;
    }
    res.json(rows);
};

export const LgetMasterDataDetailByMasterDataId = async (req, res) => {
    const { masterdataid } = req.params;
    const { rows} = await pool.query(
        "SELECT * FROM dbo.masterdatadetail Where isactive=B'1' and masterdataid=$1 ", [masterdataid]);
    if (rows.length === 0) {
        res.status(404).json({message: "No masterdatadetail data found"});
        return;
    }
    res.json(rows);
};

export const LcreateMasterDataDetail = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "INSERT INTO dbo.masterdatadetail (masterdataid, value, description, sequence, isactive) VALUES ($1, $2, $3, $4,B'1') RETURNING *",
        [data.masterdataid, data.value, data.description, data.sequence]
    );
    res.json(rows[0]);
}

export const LupdateMasterDataDetail = async (req, res) => {
    const data = req.body;
    const { rows} = await pool.query(
        "UPDATE dbo.masterdatadetail SET masterdataid=$1, value=$2, description=$3, sequence=$4, modifieddate=NOW() WHERE isactive=B'1' and id=$5 RETURNING *",
        [data.masterdataid, data.value, data.description, data.sequence, data.id]
    );
    res.json(rows[0]);
};

export const LdeleteMasterDataDetail = async (req, res) => {
    const { id } = req.params;
    const { rows, rowCount} = await pool.query(
        "UPDATE dbo.masterdatadetail SET isactive=B'0', modifieddate=NOW() WHERE isactive=B'1' and  id=$1 RETURNING *", [id]
    );

    if (rowCount === 0) {
        res.status(404).json({message: "No masterdatadetail data found to delete"});
        return;
    }

    res.json(rows[0]);
};