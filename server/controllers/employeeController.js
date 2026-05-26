const db = require('../db');

const getEmployees = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', department = '', status = '' } = req.query;
    const limitVal = Math.max(1, parseInt(limit, 10) || 10);
    const pageVal = Math.max(1, parseInt(page, 10) || 1);
    const offsetVal = (pageVal - 1) * limitVal;

    let query = `SELECT * FROM employees WHERE 1=1`;
    const params = [];
    let paramIndex = 1;

    if (search) {
      query += ` AND (full_name ILIKE $${paramIndex} OR email ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (department) {
      query += ` AND department = $${paramIndex}`;
      params.push(department);
      paramIndex++;
    }

    if (status) {
      query += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limitVal, offsetVal);

    const { rows } = await db.query(query, params);

    // Get total count for pagination
    let countQuery = `SELECT COUNT(*) FROM employees WHERE 1=1`;
    const countParams = [];
    let countParamIndex = 1;

    if (search) {
      countQuery += ` AND (full_name ILIKE $${countParamIndex} OR email ILIKE $${countParamIndex})`;
      countParams.push(`%${search}%`);
      countParamIndex++;
    }

    if (department) {
      countQuery += ` AND department = $${countParamIndex}`;
      countParams.push(department);
      countParamIndex++;
    }

    if (status) {
      countQuery += ` AND status = $${countParamIndex}`;
      countParams.push(status);
      countParamIndex++;
    }

    const { rows: countRows } = await db.query(countQuery, countParams);
    const total = parseInt(countRows[0].count, 10);

    res.json({
      employees: rows,
      totalPages: Math.ceil(total / limitVal),
      currentPage: pageVal,
      totalEmployees: total,
    });
  } catch (error) {
    console.error('get employees err:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM employees WHERE id = $1', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Server error' });
  }
};

const createEmployee = async (req, res) => {
  try {
    const {
      full_name,
      email,
      phone,
      department,
      position,
      salary,
      date_of_joining,
      status,
      photo_url,
    } = req.body;

    // Check if email exists
    const checkEmail = await db.query('SELECT * FROM employees WHERE email = $1', [email]);
    if (checkEmail.rows.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const query = `
      INSERT INTO employees (
        full_name, email, phone, department, position, salary, date_of_joining, status, photo_url
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;

    const values = [
      full_name,
      email,
      phone,
      department,
      position,
      salary,
      date_of_joining,
      status || 'Active',
      photo_url,
    ];

    const { rows } = await db.query(query, values);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error('create employee err:', error);
    res.status(500).json({ message: 'Error creating: ' + error.message });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      full_name,
      email,
      phone,
      department,
      position,
      salary,
      date_of_joining,
      status,
      photo_url,
    } = req.body;

    // Check if email exists for another employee
    const checkEmail = await db.query('SELECT * FROM employees WHERE email = $1 AND id != $2', [email, id]);
    if (checkEmail.rows.length > 0) {
      return res.status(400).json({ message: 'Email already exists for another employee' });
    }

    const query = `
      UPDATE employees SET
        full_name = $1,
        email = $2,
        phone = $3,
        department = $4,
        position = $5,
        salary = $6,
        date_of_joining = $7,
        status = $8,
        photo_url = $9,
        updated_at = NOW()
      WHERE id = $10
      RETURNING *
    `;

    const values = [
      full_name,
      email,
      phone,
      department,
      position,
      salary,
      date_of_joining,
      status,
      photo_url,
      id,
    ];

    const { rows } = await db.query(query, values);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Update failed' });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('DELETE FROM employees WHERE id = $1 RETURNING *', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ message: 'Employee deleted successfully', employee: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Delete failed' });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    // Total employees
    const totalRes = await db.query('SELECT COUNT(*) FROM employees');
    const totalCount = parseInt(totalRes.rows[0].count, 10);

    // Status breakdown (Active vs Inactive)
    const statusRes = await db.query(`
      SELECT status, COUNT(*) 
      FROM employees 
      GROUP BY status
    `);
    const activeCount = parseInt(statusRes.rows.find(r => r.status === 'Active')?.count || 0, 10);
    const inactiveCount = parseInt(statusRes.rows.find(r => r.status === 'Inactive')?.count || 0, 10);

    // Department breakdown
    const deptRes = await db.query(`
      SELECT department, COUNT(*) 
      FROM employees 
      GROUP BY department
    `);
    const departments = deptRes.rows.map(r => ({
      name: r.department,
      count: parseInt(r.count, 10)
    }));

    // Recent Hires
    const recentRes = await db.query(`
      SELECT * FROM employees 
      ORDER BY date_of_joining DESC, created_at DESC 
      LIMIT 5
    `);

    res.json({
      totalEmployees: totalCount,
      activeCount,
      inactiveCount,
      departments,
      recentHires: recentRes.rows
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to get stats' });
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getDashboardStats
};
