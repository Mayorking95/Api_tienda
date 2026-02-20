import pg from 'pg';

// export const pool = new pg.Pool({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'DB_CentralBaterias',
//   password: 'postgres',
//   port: 5432
// });

export const pool = new pg.Pool({
  user: 'centralbaterias_user',
  host: 'http://dpg-d5v8ubnpm1nc73cd7ut0-a.virginia-postgres.render.com/',
  database: 'centralbaterias',
  password: '2NIkifKmvTdzIxK2o8nWjhwf0VlVrYbK',
  port: 5432
});